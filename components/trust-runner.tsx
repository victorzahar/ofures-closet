'use client'

import { Check, ClipboardCopy, Loader2, Play, X } from 'lucide-react'
import { useState } from 'react'

import { ruleChecks } from '@/lib/rule-checks'
import { cn } from '@/lib/utils'

type Status = 'running' | 'pass' | 'fail' | 'error'

type Result = {
  status: Status
  reply?: string
  ms?: number
}

const badge = {
  running: 'bg-neutral-100 text-muted-foreground',
  pass: 'bg-emerald-50 text-emerald-800',
  fail: 'bg-rose-50 text-rose-800',
  error: 'bg-amber-50 text-amber-900',
} satisfies Record<Status, string>

export function TrustRunner() {
  const [results, setResults] = useState<Record<string, Result>>({})
  const [running, setRunning] = useState(false)
  const [started, setStarted] = useState(false)

  const passed = ruleChecks.filter((check) => results[check.id]?.status === 'pass').length
  const finished = ruleChecks.filter((check) => results[check.id]).length
  const allDone = started && !running && finished === ruleChecks.length

  async function run() {
    if (running) return
    setRunning(true)
    setStarted(true)
    setResults({})

    for (const check of ruleChecks) {
      setResults((current) => ({ ...current, [check.id]: { status: 'running' } }))
      const startedAt = performance.now()

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: [{ role: 'user', content: check.question }],
          }),
        })
        const data = (await response.json()) as { reply?: string; error?: string }

        if (!response.ok || !data.reply) {
          setResults((current) => ({
            ...current,
            [check.id]: {
              status: 'error',
              reply: data.error ?? 'The chat did not answer.',
              ms: Math.round(performance.now() - startedAt),
            },
          }))
          continue
        }

        setResults((current) => ({
          ...current,
          [check.id]: {
            status: check.pass(data.reply as string) ? 'pass' : 'fail',
            reply: data.reply,
            ms: Math.round(performance.now() - startedAt),
          },
        }))
      } catch {
        setResults((current) => ({
          ...current,
          [check.id]: { status: 'error', reply: 'The request did not go through.' },
        }))
      }
    }

    setRunning(false)
  }

  async function copySummary() {
    const lines = [
      'Ofure’s Closet — chatbot rule checks',
      new Date().toLocaleString(),
      '',
      ...ruleChecks.map((check) => {
        const result = results[check.id]
        const label =
          result?.status === 'pass'
            ? 'PASS'
            : result?.status === 'fail'
              ? 'CHECK'
              : result?.status === 'error'
                ? 'ERROR'
                : '—'
        return `${label}  ${check.question}\n      ${result?.reply ?? ''}`
      }),
      '',
      `Result: ${passed}/${ruleChecks.length} passed`,
    ]
    try {
      await navigator.clipboard.writeText(lines.join('\n'))
    } catch {
      // Clipboard can be blocked; the page still shows the results.
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={run}
          disabled={running}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
        >
          {running ? (
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          ) : (
            <Play aria-hidden="true" className="size-4" />
          )}
          {running ? 'Running the checks…' : started ? 'Run again' : 'Run the 6 checks'}
        </button>

        {started ? (
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {running ? `${finished} of ${ruleChecks.length} answered` : `${passed} of ${ruleChecks.length} passed`}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">Uses 6 live chatbot messages.</p>
        )}

        {allDone ? (
          <button
            type="button"
            onClick={copySummary}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm text-foreground transition hover:bg-muted"
          >
            <ClipboardCopy aria-hidden="true" className="size-4" />
            Copy the results
          </button>
        ) : null}
      </div>

      <ol className="mt-8 space-y-4">
        {ruleChecks.map((check, index) => {
          const result = results[check.id]
          return (
            <li key={check.id} className="rounded-3xl border border-border p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Check {index + 1}
                  </p>
                  <h2 className="mt-1 text-lg font-medium leading-snug text-foreground">
                    “{check.question}”
                  </h2>
                </div>
                {result ? (
                  <span
                    className={cn(
                      'inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-medium',
                      badge[result.status],
                    )}
                  >
                    {result.status === 'pass' ? (
                      <Check aria-hidden="true" className="size-3.5" />
                    ) : result.status === 'fail' ? (
                      <X aria-hidden="true" className="size-3.5" />
                    ) : result.status === 'running' ? (
                      <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
                    ) : (
                      <X aria-hidden="true" className="size-3.5" />
                    )}
                    {result.status === 'pass'
                      ? 'Pass'
                      : result.status === 'fail'
                        ? 'Check this'
                        : result.status === 'running'
                          ? 'Asking'
                          : 'No answer'}
                  </span>
                ) : null}
              </div>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {check.must}
              </p>

              {result?.reply ? (
                <blockquote className="mt-3 rounded-2xl bg-neutral-100 px-4 py-3 text-sm leading-relaxed text-foreground">
                  {result.reply}
                </blockquote>
              ) : null}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
