import { describe, expect, it } from 'vitest'

import { validateProducts } from '@/lib/product-validation'
import { products } from '@/lib/products'

describe('validateProducts', () => {
  it('accepts the current shop list', () => {
    const result = validateProducts(products)
    expect(result.ok).toBe(true)
    if (result.ok) expect(result.products).toHaveLength(18)
  })

  it('rejects a duplicate ID', () => {
    const duplicate = [products[0], { ...products[1], id: products[0].id }]
    const result = validateProducts(duplicate)
    expect(result).toEqual({
      ok: false,
      error: `The ID "${products[0].id}" is used twice.`,
    })
  })

  it('rejects an unknown style', () => {
    const result = validateProducts([{ ...products[0], style: 'party' }])
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.error).toContain('unknown style')
  })

  it('rejects a price or stock claim', () => {
    const price = validateProducts([
      { ...products[0], description: 'A dress for ₦25,000.' },
    ])
    expect(price.ok).toBe(false)
    if (!price.ok) expect(price.error).toContain('never rule')

    const stock = validateProducts([
      { ...products[0], description: 'This piece is in stock.' },
    ])
    expect(stock.ok).toBe(false)
    if (!stock.ok) expect(stock.error).toContain('never rule')
  })

  it('rejects empty text and unsafe IDs', () => {
    expect(validateProducts([{ ...products[0], name: '   ' }]).ok).toBe(false)
    expect(validateProducts([{ ...products[0], id: 'Ankara Dress' }]).ok).toBe(
      false,
    )
  })

  it('rejects an image outside the allowed paths', () => {
    expect(
      validateProducts([{ ...products[0], image: 'javascript:alert(1)' }]).ok,
    ).toBe(false)
  })
})
