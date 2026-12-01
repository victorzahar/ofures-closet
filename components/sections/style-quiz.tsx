'use client'

import { ArrowLeft, RotateCcw } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

import { EnquireButton } from '@/components/enquire-button'
import { styles } from '@/lib/catalogue'
import { whatsappUrl } from '@/lib/shop'

type StyleId = (typeof styles)[number]['id']

const questions: { question: string; options: { label: string; style: StyleId }[] }[] = [
  {
    question: 'Where are you going?',
    options: [
      { label: 'Everyday — errands, church, brunch', style: 'everyday' },
      { label: 'Work — office, meetings, presentations', style: 'smart' },
      { label: 'A celebration — wedding, owambe', style: 'occasions' },
    ],
  },
  {
    question: 'How do you like clothes to sit?',
    options: [
      { label: 'Loose and easy', style: 'everyday' },
      { label: 'Clean and tailored', style: 'smart' },
      { label: 'Dressed up, with shine', style: 'occasions' },
    ],
  },
  {
    question: 'What catches your eye first?',
    options: [
      { label: 'Soft, simple colours', style: 'everyday' },
      { label: 'Suiting and structure', style: 'smart' },
      { label: 'Bold prints and satin', style: 'occasions' },
    ],
  },
]

function winner(answers: StyleId[]): StyleId {
  const score: Record<StyleId, number> = { everyday: 0, smart: 0, occasions: 0 }
  for (const answer of answers) score[answer] += 1
  return (Object.keys(score) as StyleId[]).reduce((best, id) =>
    score[id] > score[best] ? id : best,
  )
}

/**
 * Three questions, one starting point. It recommends a collection to look at;
 * it never claims a piece is in stock and it ends at Enquire.
 */
export function StyleQuiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<StyleId[]>([])

  const done = answers.length === questions.length
  const result = done ? styles.find((style) => style.id === winner(answers)) : null

  function choose(style: StyleId) {
    setAnswers((current) => [...current, style])
    setStep((current) => current + 1)
  }

  function back() {
    if (answers.length === 0) return
    setAnswers((current) => current.slice(0, -1))
    setStep((current) => Math.max(0, current - 1))
  }

  function restart() {
    setAnswers([])
    setStep(0)
  }

  return (
    <section
      id="style-quiz"
      aria-labelledby="style-quiz-heading"
      className="mx-auto w-full max-w-6xl px-3 py-12 sm:px-5"
    >
      <h2
        data-aos="fade-up"
        id="style-quiz-heading"
        className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
      >
        Find your look
      </h2>
      <p
        data-aos="fade-up"
        data-aos-delay="100"
        className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground"
      >
        Three quick questions. We will point you at a style to start from — our
        team still checks the piece and your size.
      </p>

      <div
        data-aos="fade-up"
        className="mt-6 rounded-3xl bg-neutral-100 p-5 sm:max-w-2xl sm:p-8"
      >
        {result ? (
          <div aria-live="polite">
            <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
              Your style
            </p>
            <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="relative aspect-[4/5] w-full max-w-[12rem] overflow-hidden rounded-2xl bg-neutral-200">
                <Image
                  src={result.image}
                  alt={result.alt}
                  fill
                  sizes="192px"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-medium text-foreground">{result.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  {result.blurb} Our team will tell you what is in that style and
                  whether your size is there.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <EnquireButton
                    href={whatsappUrl(
                      `Hello Ofure's Closet, the style quiz pointed me to ${result.title}. Please show me what you have in that style and check my size.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="sm"
                  >
                    Ask about this look
                    <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
                  </EnquireButton>
                  <button
                    type="button"
                    onClick={restart}
                    className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium text-muted-foreground transition hover:text-foreground"
                  >
                    <RotateCcw aria-hidden="true" className="size-4" />
                    Start again
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div aria-live="polite">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                Question {step + 1} of {questions.length}
              </p>
              <div className="flex gap-1.5" aria-hidden="true">
                {questions.map((_, index) => (
                  <span
                    key={index}
                    className={
                      index <= step
                        ? 'h-1.5 w-6 rounded-full bg-foreground'
                        : 'h-1.5 w-6 rounded-full bg-neutral-300'
                    }
                  />
                ))}
              </div>
            </div>

            <h3 className="mt-4 text-xl font-medium text-foreground sm:text-2xl">
              {questions[step].question}
            </h3>

            <div className="mt-4 flex flex-col gap-2" role="group" aria-label={questions[step].question}>
              {questions[step].options.map((option) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => choose(option.style)}
                  className="rounded-2xl border border-border bg-background px-4 py-3 text-left text-base text-foreground transition hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {option.label}
                </button>
              ))}
            </div>

            {step > 0 ? (
              <button
                type="button"
                onClick={back}
                className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
                Back
              </button>
            ) : null}
          </div>
        )}
      </div>
    </section>
  )
}
