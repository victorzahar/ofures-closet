import testimonialsData from '@/data/testimonials.json'

import { containsBlockedShopClaim } from '@/lib/content-guard'

export type Testimonial = {
  id: string
  quote: string
  name: string
  location: string
  approved: boolean
}

export const testimonials: Testimonial[] = testimonialsData

/** Only testimonials Miss Ofure has approved and has permission to publish. */
export const approvedTestimonials = testimonials.filter(
  (testimonial) => testimonial.approved,
)

const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export type TestimonialValidationResult =
  | { ok: true; testimonials: Testimonial[] }
  | { ok: false; error: string }

function text(value: unknown, field: string, max: number): string {
  if (typeof value !== 'string') throw new Error(`${field} must be text.`)
  const trimmed = value.trim()
  if (!trimmed) throw new Error(`${field} cannot be empty.`)
  if (trimmed.length > max) {
    throw new Error(`${field} must be ${max} characters or fewer.`)
  }
  return trimmed
}

export function validateTestimonials(
  value: unknown,
): TestimonialValidationResult {
  if (!Array.isArray(value)) {
    return { ok: false, error: 'Testimonials must be a list.' }
  }
  if (value.length > 30) {
    return { ok: false, error: 'Keep testimonials to 30 or fewer.' }
  }

  const result: Testimonial[] = []
  const ids = new Set<string>()

  try {
    value.forEach((entry, index) => {
      const position = `Testimonial ${index + 1}`
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
        throw new Error(`${position} is not a testimonial.`)
      }

      const item = entry as Record<string, unknown>
      const id = text(item.id, `${position} ID`, 80)
      const quote = text(item.quote, `${position} quote`, 400)
      const name = text(item.name, `${position} name`, 80)
      const location = text(item.location, `${position} location`, 80)

      if (!idPattern.test(id)) {
        throw new Error(
          `${position} ID must use lowercase letters, numbers and single hyphens.`,
        )
      }
      if (ids.has(id)) throw new Error(`The ID "${id}" is used twice.`)
      ids.add(id)

      if (typeof item.approved !== 'boolean') {
        throw new Error(`${position} must be marked approved or not approved.`)
      }
      if (containsBlockedShopClaim(quote)) {
        throw new Error(
          `${position} mentions a price or stock. Choose a quote that follows the never rule.`,
        )
      }

      result.push({ id, quote, name, location, approved: item.approved })
    })
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error ? error.message : 'Testimonials could not be checked.',
    }
  }

  return { ok: true, testimonials: result }
}
