'use client'

import { useState } from 'react'

import { EnquireButton } from '@/components/enquire-button'
import { whatsappUrl } from '@/lib/shop'
import { closestSize, type SizeMatch } from '@/lib/size-chart'

const fields = [
  { key: 'bust', label: 'Bust', hint: 'around the fullest part' },
  { key: 'waist', label: 'Waist', hint: 'around the narrowest part' },
  { key: 'hips', label: 'Hips', hint: 'around the fullest part' },
] as const

type FieldKey = (typeof fields)[number]['key']

function parse(value: string): number | null {
  const number = Number(value)
  if (!Number.isFinite(number) || number < 40 || number > 200) return null
  return number
}

/**
 * Recommends which size to ask about from the measurements. It is a guide:
 * it never says a size is available, and it always sends the customer to the
 * team to check the actual piece.
 */
export function SizeFinder() {
  const [values, setValues] = useState<Record<FieldKey, string>>({
    bust: '',
    waist: '',
    hips: '',
  })
  const [result, setResult] = useState<SizeMatch | null>(null)

  const filled = fields.filter((field) => parse(values[field.key]) !== null)
  const ready = filled.length === fields.length

  function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!ready) return
    setResult(
      closestSize({
        bust: parse(values.bust) as number,
        waist: parse(values.waist) as number,
        hips: parse(values.hips) as number,
      }),
    )
  }

  function onChange(key: FieldKey, value: string) {
    setValues((current) => ({ ...current, [key]: value }))
    setResult(null)
  }

  return (
    <div className="mt-8 rounded-3xl bg-neutral-100 p-5 sm:max-w-2xl sm:p-6">
      <h3 className="text-xl font-medium text-foreground">Find your size</h3>
      <p className="mt-1 text-base leading-relaxed text-muted-foreground">
        Put in your measurements in centimetres and we will show the size to ask
        about. Our team still checks the piece itself.
      </p>

      <form onSubmit={onSubmit} className="mt-4">
        <div className="grid gap-3 sm:grid-cols-3">
          {fields.map((field) => (
            <div key={field.key}>
              <label
                htmlFor={`size-${field.key}`}
                className="block text-sm font-medium text-foreground"
              >
                {field.label}
                <span className="font-normal text-muted-foreground"> (cm)</span>
              </label>
              <input
                id={`size-${field.key}`}
                type="number"
                inputMode="numeric"
                min={40}
                max={200}
                step={1}
                value={values[field.key]}
                onChange={(event) => onChange(field.key, event.target.value)}
                aria-describedby={`size-${field.key}-hint`}
                className="mt-1 h-11 w-full rounded-2xl border border-border bg-background px-3 text-base text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <p
                id={`size-${field.key}-hint`}
                className="mt-1 text-xs leading-relaxed text-muted-foreground"
              >
                {field.hint}
              </p>
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={!ready}
          className="mt-4 h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition disabled:opacity-40"
        >
          Show my size
        </button>
      </form>

      {result ? (
        <div className="mt-5 rounded-2xl bg-background p-4" aria-live="polite">
          <p className="text-base text-foreground">
            Closest size:{' '}
            <strong className="font-semibold">{result.size}</strong>
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {result.exact
              ? `Your measurements sit inside size ${result.size} on our chart.`
              : `Your measurements are closest to size ${result.size} on our chart.`}{' '}
            This is a guide, not a stock check. Our team checks the actual piece
            and your size before anything is confirmed.
          </p>
          <div className="mt-4">
            <EnquireButton
              href={whatsappUrl(
                `Hello Ofure's Closet, I used the size guide and it suggests size ${result.size}. Please check a piece for me.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
            >
              Ask about size {result.size}
              <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
            </EnquireButton>
          </div>
        </div>
      ) : null}
    </div>
  )
}
