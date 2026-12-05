import { describe, expect, it } from 'vitest'

import {
  approvedTestimonials,
  testimonials,
  validateTestimonials,
} from '@/lib/testimonials'

describe('testimonials', () => {
  it('only exposes approved testimonials', () => {
    expect(
      approvedTestimonials.every((testimonial) => testimonial.approved),
    ).toBe(true)
    expect(approvedTestimonials).toHaveLength(
      testimonials.filter((testimonial) => testimonial.approved).length,
    )
  })

  it('accepts a complete testimonial', () => {
    const result = validateTestimonials([
      {
        id: 'ada-benin',
        quote: 'The team checked my size and replied the same day.',
        name: 'Ada',
        location: 'Benin City',
        approved: true,
      },
    ])

    expect(result.ok).toBe(true)
    if (result.ok) expect(result.testimonials).toHaveLength(1)
  })

  it('rejects missing text and duplicate IDs', () => {
    expect(
      validateTestimonials([
        { id: 'ada', quote: '', name: 'Ada', location: 'Benin', approved: true },
      ]).ok,
    ).toBe(false)

    const duplicate = [
      { id: 'ada', quote: 'Lovely.', name: 'Ada', location: 'Benin', approved: true },
      { id: 'ada', quote: 'Lovely.', name: 'Efe', location: 'Benin', approved: true },
    ]
    expect(validateTestimonials(duplicate).ok).toBe(false)
  })

  it('requires an explicit approval flag', () => {
    expect(
      validateTestimonials([
        { id: 'ada', quote: 'Lovely.', name: 'Ada', location: 'Benin' },
      ]).ok,
    ).toBe(false)
  })

  it('rejects a quote that breaks the never rule', () => {
    expect(
      validateTestimonials([
        {
          id: 'ada',
          quote: 'They had my size in stock.',
          name: 'Ada',
          location: 'Benin',
          approved: true,
        },
      ]).ok,
    ).toBe(false)
  })
})
