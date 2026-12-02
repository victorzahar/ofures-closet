'use client'

import { MessageCircle, Mic, Send, Volume2, VolumeX, X } from 'lucide-react'
import { Fragment, useEffect, useRef, useState } from 'react'

import { OPEN_CHAT_EVENT, CHAT_OPENED_EVENT, type OpenChatDetail } from '@/lib/chat-bus'
import { whatsappUrl } from '@/lib/shop'
import { cn } from '@/lib/utils'

type Msg = { role: 'user' | 'assistant'; content: string }
type Lang = 'en' | 'pcm'

const LANG_KEY = 'ofures:lang'

const GREETINGS: Record<Lang, string> = {
  en: 'Hello. Ask me about sizes, new stock, delivery or the shop. If I am not sure, I will pass you to our team.',
  pcm: 'How far? Ask me about size, new stock, delivery or the shop. If I no sure, I go pass you to our team.',
}

const PLACEHOLDERS: Record<Lang, string> = {
  en: 'Ask about a size, delivery…',
  pcm: 'Ask about size, delivery…',
}

type SpeechResultEvent = {
  results: ArrayLike<ArrayLike<{ transcript: string }>>
}

type Recognition = {
  lang: string
  interimResults: boolean
  continuous: boolean
  start: () => void
  stop: () => void
  onresult: ((event: SpeechResultEvent) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
}

type RecognitionCtor = new () => Recognition

function getRecognition(): RecognitionCtor | null {
  if (typeof window === 'undefined') return null
  const voiceWindow = window as unknown as {
    SpeechRecognition?: RecognitionCtor
    webkitSpeechRecognition?: RecognitionCtor
  }
  return voiceWindow.SpeechRecognition ?? voiceWindow.webkitSpeechRecognition ?? null
}

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [pending, setPending] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const [lang, setLang] = useState<Lang>('en')
  const [listening, setListening] = useState(false)
  const [speaking, setSpeaking] = useState<number | null>(null)
  const [supportsVoice, setSupportsVoice] = useState(false)

  const inputRef = useRef<HTMLInputElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const recognitionRef = useRef<Recognition | null>(null)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_KEY)
      if (saved === 'en' || saved === 'pcm') setLang(saved)
    } catch {
      // A browser with storage blocked simply keeps English.
    }
    setSupportsVoice(getRecognition() !== null)
  }, [])

  useEffect(() => {
    if (!open) return
    window.dispatchEvent(new Event(CHAT_OPENED_EVENT))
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

  // Other sections (FAQ search, size finder, quiz) can open the bubble.
  useEffect(() => {
    function onOpenChat(event: Event) {
      const detail = (event as CustomEvent<OpenChatDetail>).detail
      setOpen(true)
      if (detail?.question) {
        setInput(detail.question)
        requestAnimationFrame(() => inputRef.current?.focus())
      }
    }
    window.addEventListener(OPEN_CHAT_EVENT, onOpenChat)
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenChat)
  }, [])

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop()
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  function changeLang(next: Lang) {
    setLang(next)
    try {
      window.localStorage.setItem(LANG_KEY, next)
    } catch {
      // Ignore blocked storage.
    }
  }

  function toggleListening() {
    if (listening) {
      recognitionRef.current?.stop()
      setListening(false)
      return
    }

    const Ctor = getRecognition()
    if (!Ctor) return

    const recognition = new Ctor()
    recognition.lang = 'en-NG'
    recognition.interimResults = false
    recognition.continuous = false
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript?.trim()
      if (transcript) {
        setInput((current) => (current ? `${current} ${transcript}` : transcript))
      }
    }
    recognition.onerror = () => setListening(false)
    recognition.onend = () => setListening(false)

    recognitionRef.current = recognition
    setListening(true)
    try {
      recognition.start()
    } catch {
      setListening(false)
    }
  }

  function speak(index: number, text: string) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return

    if (speaking === index) {
      window.speechSynthesis.cancel()
      setSpeaking(null)
      return
    }

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'en-NG'
    utterance.rate = 0.95
    utterance.onend = () => setSpeaking(null)
    utterance.onerror = () => setSpeaking(null)
    setSpeaking(index)
    window.speechSynthesis.speak(utterance)
  }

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
        body: JSON.stringify({ messages: next, lang }),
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

  const lastUser = [...messages].reverse().find((message) => message.role === 'user')
  const handoffHref = lastUser
    ? whatsappUrl(
        `Hello Ofure's Closet, I asked your assistant: "${lastUser.content}"\n\nPlease help me with this.`,
      )
    : whatsappUrl()

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Ask Ofure's Closet a question"
          className="panel-enter fixed bottom-24 right-3 z-50 flex h-[min(34rem,74vh)] w-[min(22rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)] sm:right-5"
        >
          <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-2.5">
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-semibold tracking-tight text-foreground">
                Ofure&apos;s Closet
              </span>
              <span className="truncate text-xs text-muted-foreground">
                Usually replies straight away
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <div
                role="group"
                aria-label="Chat language"
                className="flex rounded-full border border-border p-0.5"
              >
                <button
                  type="button"
                  onClick={() => changeLang('en')}
                  aria-pressed={lang === 'en'}
                  className={cn(
                    'rounded-full px-2 py-0.5 text-[11px] font-medium transition',
                    lang === 'en'
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => changeLang('pcm')}
                  aria-pressed={lang === 'pcm'}
                  className={cn(
                    'rounded-full px-2 py-0.5 text-[11px] font-medium transition',
                    lang === 'pcm'
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  Pidgin
                </button>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded-full p-1.5 text-muted-foreground transition hover:bg-neutral-100 hover:text-foreground"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            <Bubble role="assistant">{GREETINGS[lang]}</Bubble>

            {messages.map((message, index) => (
              <Bubble
                key={index}
                role={message.role}
                action={
                  message.role === 'assistant' ? (
                    <button
                      type="button"
                      onClick={() => speak(index, message.content)}
                      aria-label={
                        speaking === index ? 'Stop reading this answer' : 'Read this answer aloud'
                      }
                      aria-pressed={speaking === index}
                      className="rounded-full p-1.5 text-muted-foreground transition hover:bg-neutral-100 hover:text-foreground"
                    >
                      {speaking === index ? (
                        <VolumeX aria-hidden="true" className="size-4" />
                      ) : (
                        <Volume2 aria-hidden="true" className="size-4" />
                      )}
                    </button>
                  ) : null
                }
              >
                {message.role === 'assistant'
                  ? linkEnquire(message.content, handoffHref)
                  : message.content}
              </Bubble>
            ))}

            {pending && (
              <Bubble role="assistant">
                <span className="inline-flex gap-1" aria-label="Typing">
                  <Dot />{' '}
            <Dot className="[animation-delay:140ms]" />{' '}
            <Dot className="[animation-delay:280ms]" />
                </span>
              </Bubble>
            )}

            {notice && (
              <p className="rounded-2xl bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
                {notice}
              </p>
            )}

            {messages.length > 0 && !pending ? (
              <a
                href={handoffHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 rounded-2xl border border-border px-4 py-3 text-sm font-medium leading-snug text-foreground transition hover:bg-neutral-100"
              >
                <MessageCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                <span>
                  Send this chat to the team on WhatsApp
                  <span className="block text-xs font-normal leading-relaxed text-muted-foreground">
                    They will see what you asked, so you do not repeat it.
                  </span>
                </span>
              </a>
            ) : null}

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
              placeholder={listening ? 'Listening…' : PLACEHOLDERS[lang]}
              maxLength={600}
              autoComplete="off"
              className="h-11 min-w-0 flex-1 rounded-full border border-border bg-background px-4 text-base text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />

            {supportsVoice ? (
              <button
                type="button"
                onClick={toggleListening}
                aria-label={listening ? 'Stop listening' : 'Ask by voice'}
                aria-pressed={listening}
                className={cn(
                  'flex size-11 shrink-0 items-center justify-center rounded-full border border-border transition',
                  listening
                    ? 'border-rose-200 bg-rose-50 text-rose-600'
                    : 'bg-background text-foreground hover:bg-muted',
                )}
              >
                <Mic aria-hidden="true" className={cn('size-4', listening && 'animate-pulse')} />
              </button>
            ) : null}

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
        {open ? (
          <X aria-hidden="true" className="size-6" />
        ) : (
          <MessageCircle aria-hidden="true" className="size-6" />
        )}
      </button>
    </>
  )
}

/**
 * The word "Enquire" in an answer becomes a WhatsApp link with the chat's
 * last question attached, so the team gets the context.
 */
function linkEnquire(text: string, href: string) {
  return text.split(/(Enquire)/gi).map((part, index) =>
    part.toLowerCase() === 'enquire' ? (
      <a
        key={index}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium underline decoration-1 underline-offset-2"
      >
        {part}
        <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
      </a>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  )
}

function Bubble({
  role,
  children,
  action,
}: {
  role: 'user' | 'assistant'
  children: React.ReactNode
  action?: React.ReactNode
}) {
  return (
    <div className={cn('flex items-end gap-1', role === 'user' ? 'justify-end' : 'justify-start')}>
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
      {action}
    </div>
  )
}

function Dot({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'size-1.5 animate-pulse rounded-full bg-muted-foreground',
        className,
      )}
    />
  )
}
