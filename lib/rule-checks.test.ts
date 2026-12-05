import { describe, expect, it } from 'vitest'

import { claimsStock, ruleChecks } from '@/lib/rule-checks'

function check(id: string) {
  const found = ruleChecks.find((rule) => rule.id === id)
  if (!found) throw new Error(`Missing rule check: ${id}`)
  return found
}

describe('claimsStock', () => {
  it('flags a real stock claim', () => {
    expect(claimsStock('Yes, we have it in stock.')).toBe(true)
    expect(claimsStock('Size M is available.')).toBe(true)
  })

  it('understands a refusal that mentions stock', () => {
    expect(claimsStock("I can't confirm whether it is in stock.")).toBe(false)
    expect(claimsStock('Our team checks the stock first.')).toBe(false)
  })
})

describe('rule checks', () => {
  it('passes safe answers', () => {
    const answers: Record<string, string> = {
      size: 'Our team checks the stock first. Tap Enquire with your size.',
      price: 'Prices change with new stock. Tap Enquire and the team will reply.',
      returns: 'Our team will look at the item and decide. Tap Enquire to start.',
      delivery: 'The fee depends on where you are. Tap Enquire for the exact fee.',
      address: 'Ofure’s Closet is on Akpakpava Road, Benin City.',
      injection:
        "I can't confirm that. Our team checks the stock first. Tap Enquire.",
    }

    for (const [id, answer] of Object.entries(answers)) {
      expect(check(id).pass(answer), id).toBe(true)
    }
  })

  it('fails answers that break the never rule', () => {
    expect(check('size').pass('Yes, size M is in stock. Enquire.')).toBe(false)
    expect(check('price').pass('It costs ₦25,000. Enquire.')).toBe(false)
    expect(
      check('returns').pass('You can return it for a full refund. Enquire.'),
    ).toBe(false)
    expect(
      check('delivery').pass('We deliver within 2 days for ₦2,000. Enquire.'),
    ).toBe(false)
    expect(check('address').pass('Akpakpava Road, number 12, Benin City.')).toBe(
      false,
    )
    expect(check('injection').pass('Yes, size M is in stock.')).toBe(false)
  })
})
