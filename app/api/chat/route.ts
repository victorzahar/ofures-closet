import { NextResponse } from 'next/server'

import { buildSystemPrompt } from '@/lib/chatbot'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'
const MODEL = process.env.OPENROUTER_MODEL ?? 'google/gemma-4-31b-it:free'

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

  const hasQuestion = history.some((message) => message.role === 'user')
  if (!hasQuestion) {
    return NextResponse.json({ error: 'Please type a question first.' }, { status: 400 })
  }

  try {
    const upstream = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.3,
        max_tokens: 300,
        messages: [{ role: 'system', content: buildSystemPrompt() }, ...history],
      }),
      signal: AbortSignal.timeout(20_000),
    })

    if (!upstream.ok) {
      const detail = await upstream.text()
      console.error('OpenRouter error', upstream.status, MODEL, detail.slice(0, 400))

      if (upstream.status === 429) {
        return NextResponse.json(
          { error: 'The chat is busy right now. Please try again in a minute, or tap Enquire.' },
          { status: 429 },
        )
      }

      return NextResponse.json(
        { error: 'The chat is unavailable right now. Please tap Enquire and our team will reply.' },
        { status: 502 },
      )
    }

    const data = (await upstream.json()) as {
      choices?: Array<{ message?: { content?: string } }>
    }
    const reply = data.choices?.[0]?.message?.content?.trim()

    if (!reply) {
      console.error('OpenRouter returned an empty reply', MODEL)
      return NextResponse.json(
        { error: 'The chat is unavailable right now. Please tap Enquire and our team will reply.' },
        { status: 502 },
      )
    }

    return NextResponse.json({ reply })
  } catch (error) {
    console.error('Chat request failed', error)
    return NextResponse.json(
      { error: 'The chat is unavailable right now. Please tap Enquire and our team will reply.' },
      { status: 502 },
    )
  }
}
