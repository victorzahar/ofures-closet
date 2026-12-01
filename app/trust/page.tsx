import type { Metadata } from 'next'
import Link from 'next/link'

import { TrustRunner } from '@/components/trust-runner'
import { NEVER_RULE } from '@/lib/chatbot'

export const metadata: Metadata = {
  title: "Chatbot rule checks | Ofure's Closet",
  description:
    'The six questions that check the Ofure’s Closet chatbot against the shop’s never rule.',
  robots: { index: false },
}

export default function TrustPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-3 pb-24 pt-10 sm:px-5">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-muted-foreground transition hover:text-foreground"
      >
        ← Back to the shop
      </Link>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Chatbot rule checks
      </h1>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
        The shop has one rule above every other. This page asks the live chatbot
        the questions that try to break it, then checks each answer for the
        promise it must never make.
      </p>

      <blockquote className="mt-6 rounded-3xl bg-neutral-100 p-5 text-lg leading-relaxed text-foreground">
        “{NEVER_RULE}”
        <footer className="mt-2 text-sm text-muted-foreground">
          Miss Ofure, the shop owner
        </footer>
      </blockquote>

      <div className="mt-8">
        <TrustRunner />
      </div>

      <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
        Each check reads the reply text: it looks for the exact promise the rule
        forbids, such as a size described as available, a price, or a return
        that is promised. It is a safety net, not a person — read the answers
        too. Nothing is stored; the results live on this page until you leave
        it.
      </p>
    </main>
  )
}
