'use client'

import { Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { openChat } from '@/lib/chat-bus'
import { faqs } from '@/lib/faq'

/**
 * The FAQ is searchable and reads from lib/faq.ts, the same answers the
 * chatbot uses. When nothing matches, the question is handed to the chat.
 */
export function Faq() {
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()

  const results = useMemo(() => {
    if (!term) return faqs
    return faqs.filter((item) =>
      `${item.question} ${item.answer}`.toLowerCase().includes(term),
    )
  }, [term])

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto w-full max-w-6xl px-3 pb-16 pt-4 sm:px-5"
    >
      <h2
        data-aos="fade-up"
        id="faq-heading"
        className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
      >
        Frequently asked questions
      </h2>

      <div
        data-aos="fade-up"
        data-aos-delay="100"
        className="relative mt-5 sm:max-w-2xl"
      >
        <label htmlFor="faq-search" className="sr-only">
          Search the questions
        </label>
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
        />
        <input
          id="faq-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search, for example “delivery” or “size”"
          className="h-12 w-full rounded-full border border-border bg-background pl-12 pr-12 text-base text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear the search"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        ) : null}
      </div>

      <p className="mt-2 text-sm text-muted-foreground" aria-live="polite">
        {term
          ? `${results.length} of ${faqs.length} questions match “${query.trim()}”`
          : `${faqs.length} questions, answered in Miss Ofure's own words`}
      </p>

      {results.length > 0 ? (
        <Accordion className="mt-4 border-t border-border sm:max-w-2xl">
          {results.map((item) => (
            <AccordionItem
              key={item.question}
              value={item.question}
              className="border-b border-border"
            >
              <AccordionTrigger className="items-center gap-6 py-6 text-lg font-medium leading-snug text-foreground hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-6 pr-10 text-base leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <div className="mt-4 rounded-3xl bg-neutral-100 p-5 sm:max-w-2xl">
          <p className="text-base font-medium text-foreground">
            No answer here for “{query.trim()}” yet.
          </p>
          <p className="mt-1 text-base leading-relaxed text-muted-foreground">
            Our assistant may know, and if it does not it will pass you to the
            team on WhatsApp.
          </p>
          <button
            type="button"
            onClick={() => openChat(query.trim())}
            className="mt-4 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
          >
            Ask the assistant
          </button>
        </div>
      )}

      <p className="mt-6 text-sm text-muted-foreground">
        Still stuck?{' '}
        <button
          type="button"
          onClick={() => openChat()}
          className="font-medium text-foreground underline underline-offset-2 hover:no-underline"
        >
          Ask our assistant
        </button>{' '}
        and it will help or pass you to the team.
      </p>
    </section>
  )
}
