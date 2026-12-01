import { NextResponse } from 'next/server'

import { buildSystemPrompt } from '@/lib/chatbot'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'

// Free models on OpenRouter come and go, and any single one can be rate-limited
// upstream at any moment. The first is the default; the rest are fallbacks.
// The request below tries them in order and stops at the first usable reply,
// because a model can return 200 with empty content (a reasoning model that runs
// out of tokens) and OpenRouter does not fall back in that case.
const FALLBACK_MODELS = ['recursive/flint-v1.0:free', 'openrouter/free']
const MODELS = [
  process.env.OPENROUTER_MODEL ?? 'baidu/ernie-5.5-flash-preview:free',
  ...FALLBACK_MODELS,
]

// Every free model on OpenRouter reasons before it answers, and the reasoning
// is charged to the same output budget. At 400 tokens a model can spend the
// whole budget thinking and return an empty string, so start higher and give an
// empty "length" reply one more try with room to finish.
const ANSWER_TOKENS = 900
const RETRY_TOKENS = 1600

// A model that just failed is not asked again for a few minutes. This keeps a
// burst of questions (the /trust run sends six) from spending free requests on
// a model that is already rate-limited upstream.
const SKIP_MS = 5 * 60 * 1000
const skips = new Map<string, number>()

function coolingDown(model: string, now: number): boolean {
  const until = skips.get(model)
  if (!until) return false
  if (until <= now) {
    skips.delete(model)
    return false
  }
  return true
}

function describeError(error: unknown): string {
  return error instanceof Error ? `${error.name}: ${error.message}` : String(error)
}

const MAX_HISTORY = 12
const MAX_CHARS = 600
const WINDOW_MS = 60 * 60 * 1000
const MAX_PER_WINDOW = 30

type ChatMessage = { role: 'user' | 'assistant'; content: string }

// Soft guard so one visitor cannot burn the free tier. Resets every hour.
const buckets = new Map<string, { count: number; resetAt: number }>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const bucket = buckets.get(ip)
  if (!bucket || now > bucket.resetAt) {
    buckets.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return false
  }
  bucket.count += 1
  return bucket.count > MAX_PER_WINDOW
}

function cleanMessage(value: unknown): ChatMessage | null {
  if (typeof value !== 'object' || value === null) return null
  const { role, content } = value as Record<string, unknown>
  if (role !== 'user' && role !== 'assistant') return null
  if (typeof content !== 'string') return null
  const trimmed = content.trim().slice(0, MAX_CHARS)
  if (!trimmed) return null
  return { role, content: trimmed }
}

type Attempt = {
  reply: string | null
  rateLimited: boolean
  /** The model used its whole output budget before writing an answer. */
  outOfTokens: boolean
}

/**
 * One request to one model. It never throws for a bad answer: it reports what
 * happened so the caller can decide whether to retry the model or move on.
 */
async function askModel(
  apiKey: string,
  model: string,
  maxTokens: number,
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>,
  timeoutMs: number,
): Promise<Attempt> {
  const upstream = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.3,
      max_tokens: maxTokens,
      messages,
    }),
    signal: AbortSignal.timeout(timeoutMs),
  })

  if (!upstream.ok) {
    const detail = await upstream.text()
    console.error('OpenRouter error', upstream.status, model, detail.slice(0, 300))
    return { reply: null, rateLimited: upstream.status === 429, outOfTokens: false }
  }

  const data = (await upstream.json()) as {
    choices?: Array<{ message?: { content?: string }; finish_reason?: string }>
  }
  const choice = data.choices?.[0]
  const text = choice?.message?.content?.trim()

  // Some free models decorate replies with markdown. The widget shows plain
  // text, so strip the bold markers rather than letting **Enquire** through.
  const reply = text ? text.replace(/\*\*/g, '').trim() || null : null

  if (!reply) {
    console.error('OpenRouter returned an empty reply', model, choice?.finish_reason)
  }

  return { reply, rateLimited: false, outOfTokens: choice?.finish_reason === 'length' }
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: 'The chat is not switched on yet. Please tap Enquire and our team will reply.' },
      { status: 503 },
    )
  }

  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many messages just now. Please try again in a little while, or tap Enquire.' },
      { status: 429 },
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'That message did not arrive. Please try again.' }, { status: 400 })
  }

  const raw = (body as { messages?: unknown } | null)?.messages
  const history = (Array.isArray(raw) ? raw : [])
    .map(cleanMessage)
    .filter((message): message is ChatMessage => message !== null)
    .slice(-MAX_HISTORY)

  // Pidgin changes the tone of the answer, never the facts in the FAQ.
  const lang = (body as { lang?: unknown } | null)?.lang === 'pcm' ? 'pcm' : 'en'

  const hasQuestion = history.some((message) => message.role === 'user')
  if (!hasQuestion) {
    return NextResponse.json({ error: 'Please type a question first.' }, { status: 400 })
  }

  try {
    const deadline = Date.now() + 25_000
    let sawRateLimit = false
    const messages = [
      { role: 'system' as const, content: buildSystemPrompt(lang) },
      ...history,
    ]

    const fresh = MODELS.filter((model) => !coolingDown(model, Date.now()))
    if (fresh.length === 0) skips.clear()
    if (fresh.length < MODELS.length) {
      console.info(
        'Skipping model(s) that failed in the last few minutes:',
        MODELS.filter((model) => !fresh.includes(model)).join(', '),
      )
    }
    const candidates = fresh.length > 0 ? fresh : MODELS

    for (const model of candidates) {
      for (const maxTokens of [ANSWER_TOKENS, RETRY_TOKENS]) {
        const remaining = deadline - Date.now()
        if (remaining < 2_000) break

        let attempt: Attempt
        try {
          attempt = await askModel(
            apiKey,
            model,
            maxTokens,
            messages,
            Math.min(12_000, remaining),
          )
        } catch (error) {
          console.error('OpenRouter attempt failed', model, describeError(error))
          skips.set(model, Date.now() + SKIP_MS)
          break
        }

        if (attempt.reply) {
          return NextResponse.json({ reply: attempt.reply })
        }

        if (attempt.rateLimited) {
          sawRateLimit = true
          skips.set(model, Date.now() + SKIP_MS)
          break
        }

        // An empty reply for any other reason means this model is not usable
        // right now. An empty "length" reply gets one more go with more room.
        if (!attempt.outOfTokens) {
          skips.set(model, Date.now() + SKIP_MS)
          break
        }

        if (maxTokens === RETRY_TOKENS) {
          skips.set(model, Date.now() + SKIP_MS)
        }
      }
    }

    if (sawRateLimit) {
      return NextResponse.json(
        { error: 'The chat is busy right now. Please try again in a minute, or tap Enquire.' },
        { status: 429 },
      )
    }

    return NextResponse.json(
      { error: 'The chat is unavailable right now. Please tap Enquire and our team will reply.' },
      { status: 502 },
    )
  } catch (error) {
    console.error('Chat request failed', error)
    return NextResponse.json(
      { error: 'The chat is unavailable right now. Please tap Enquire and our team will reply.' },
      { status: 502 },
    )
  }
}
