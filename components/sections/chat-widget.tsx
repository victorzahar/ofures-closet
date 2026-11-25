'use client'

import { MessageCircle, Send, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

import { cn } from '@/lib/utils'

type Msg = { role: 'user' | 'assistant'; content: string }

const GREETING =
  'Hello. Ask me about sizes, new stock, delivery or the shop. If I am not sure, I will pass you to our team.'

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [pending, setPending] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)

  const inputRef = useRef<HTMLInputElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    if (!open) return
    bottomRef.current?.scrollIntoView({ block: 'end' })
  }, [messages, pending, notice, open])

  useEffect(() => {
    if (!open) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  async function send(event: React.FormEvent) {
    event.preventDefault()
    const text = input.trim()
    if (!text || pending) return

    const next = [...messages, { role: 'user' as const, content: text }]
    setMessages(next)
    setInput('')
    setNotice(null)
    setPending(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      })

      const data = (await response.json()) as { reply?: string; error?: string }

      if (!response.ok || !data.reply) {
        setNotice(data.error ?? 'The chat is unavailable right now. Please tap Enquire.')
        return
      }

      setMessages([...next, { role: 'assistant', content: data.reply }])
    } catch {
      setNotice('The chat is unavailable right now. Please tap Enquire.')
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Ask Ofure's Closet a question"
          className="fixed bottom-24 right-3 z-50 flex h-[min(30rem,70vh)] w-[min(22rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)] sm:right-5"
        >
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-foreground">
                Ofure&apos;s Closet
              </span>
              <span className="text-xs text-muted-foreground">Usually replies straight away</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-2 text-muted-foreground transition hover:bg-neutral-100 hover:text-foreground"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            <Bubble role="assistant">{GREETING}</Bubble>

            {messages.map((message, index) => (
              <Bubble key={index} role={message.role}>
                {message.content}
              </Bubble>
            ))}

            {pending && (
              <Bubble role="assistant">
                <span className="inline-flex gap-1" aria-label="Typing">
                  <Dot /> <Dot /> <Dot />
                </span>
              </Bubble>
            )}

            {notice && (
              <p className="rounded-2xl bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
                {notice}
              </p>
            )}

            <div ref={bottomRef} />
          </div>

          <form onSubmit={send} className="flex items-center gap-2 border-t border-border p-3">
            <label htmlFor="chat-input" className="sr-only">
              Your question
            </label>
            <input
              id="chat-input"
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about a size, delivery…"
              maxLength={600}
              autoComplete="off"
              className="h-11 flex-1 rounded-full border border-border bg-background px-4 text-base text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <button
              type="submit"
              disabled={pending || !input.trim()}
              aria-label="Send message"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition disabled:opacity-40"
            >
              <Send aria-hidden="true" className="size-4" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close chat' : 'Ask us a question'}
        aria-expanded={open}
        className="fixed bottom-5 right-3 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)] transition hover:bg-primary/90 sm:right-5"
      >
        {open ? <X aria-hidden="true" className="size-6" /> : <MessageCircle aria-hidden="true" className="size-6" />}
      </button>
    </>
  )
}

function Bubble({ role, children }: { role: 'user' | 'assistant'; children: React.ReactNode }) {
  return (
    <div className={cn('flex', role === 'user' ? 'justify-end' : 'justify-start')}>
      <p
        className={cn(
          'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
          role === 'user'
            ? 'bg-primary text-primary-foreground'
            : 'bg-neutral-100 text-foreground',
        )}
      >
        {children}
      </p>
    </div>
  )
}

function Dot() {
  return <span className="size-1.5 animate-pulse rounded-full bg-muted-foreground" />
}
