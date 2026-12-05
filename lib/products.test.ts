import { describe, expect, it } from 'vitest'

import { arrivals } from '@/lib/catalogue'
import {
  buildShopSearch,
  countActiveShopFilters,
  getAskAboutProductHref,
  getShopProducts,
  parseShopFilters,
  productColours,
  productStyles,
  productTypes,
  products,
  type ShopFilters,
} from '@/lib/products'

const emptyFilters: ShopFilters = {
  types: [],
  styles: [],
  colours: [],
  query: '',
  sort: 'featured',
}

describe('product data', () => {
  it('has the original six pieces plus the twelve new pieces', () => {
    expect(products).toHaveLength(18)
    expect(new Set(products.map((product) => product.id)).size).toBe(18)
  })

  it('uses only known filter slugs', () => {
    const styles = new Set(productStyles.map((option) => option.slug))
    const types = new Set(productTypes.map((option) => option.slug))
    const colours = new Set(productColours.map((option) => option.slug))

    for (const product of products) {
      expect(styles.has(product.style)).toBe(true)
      expect(types.has(product.type)).toBe(true)
      expect(colours.has(product.colour)).toBe(true)
      expect(product.image).toMatch(/^\/images\/.+\.(?:webp|jpg)$/)
    }
  })

  it('matches the plan totals', () => {
    expect(products.filter((product) => product.style === 'occasions')).toHaveLength(6)
    expect(products.filter((product) => product.style === 'everyday')).toHaveLength(6)
    expect(
      products.filter((product) => product.style === 'smart-and-office'),
    ).toHaveLength(6)
    expect(products.filter((product) => product.type === 'dresses')).toHaveLength(6)
    expect(products.filter((product) => product.type === 'tops')).toHaveLength(4)
    expect(products.filter((product) => product.type === 'skirts')).toHaveLength(3)
    expect(products.filter((product) => product.type === 'trousers')).toHaveLength(3)
    expect(
      products.filter((product) => product.type === 'sets-and-jackets'),
    ).toHaveLength(2)
  })
})

describe('the home carousel', () => {
  it('stays on the original six pieces', () => {
    expect(arrivals).toHaveLength(6)
    expect(arrivals.map((piece) => piece.id)).toEqual(
      products.slice(0, 6).map((product) => product.id),
    )
  })
})

describe('parseShopFilters', () => {
  it('accepts comma-separated values and arrays', () => {
    expect(
      parseShopFilters({
        type: ['dresses,tops', 'skirts'],
        style: 'occasions',
        colour: ['green', 'not-a-colour'],
        q: '  ankara  ',
        sort: 'name-asc',
      }),
    ).toEqual({
      types: ['dresses', 'tops', 'skirts'],
      styles: ['occasions'],
      colours: ['green'],
      query: '  ankara  ',
      sort: 'name-asc',
    })
  })

  it('drops unknown values and falls back to featured', () => {
    expect(
      parseShopFilters({
        type: 'hats',
        style: 'old-style',
        colour: 'purple',
        sort: 'cheapest',
      }),
    ).toEqual({
      ...emptyFilters,
      query: '',
    })
  })

  it('limits the search term to 100 characters', () => {
    const parsed = parseShopFilters({ q: 'x'.repeat(150) })
    expect(parsed.query).toHaveLength(100)
  })
})

describe('buildShopSearch', () => {
  it('keeps the existing URL order and omits defaults', () => {
    expect(
      buildShopSearch({
        types: ['dresses', 'tops'],
        styles: ['occasions'],
        colours: ['green'],
        query: 'ankara',
        sort: 'name-asc',
      }),
    ).toBe(
      'type=dresses%2Ctops&style=occasions&colour=green&q=ankara&sort=name-asc',
    )
    expect(buildShopSearch(emptyFilters)).toBe('')
  })

  it('round-trips through the parser', () => {
    const filters: ShopFilters = {
      types: ['skirts'],
      styles: ['everyday'],
      colours: ['black'],
      query: 'midi',
      sort: 'name-desc',
    }
    const search = new URLSearchParams(buildShopSearch(filters))
    const params = Object.fromEntries(search)
    expect(parseShopFilters(params)).toEqual(filters)
  })
})

describe('countActiveShopFilters', () => {
  it('counts type, style and colour selections only', () => {
    expect(
      countActiveShopFilters({
        types: ['dresses', 'tops'],
        styles: ['everyday'],
        colours: ['green', 'black'],
        query: 'ankara',
        sort: 'name-asc',
      }),
    ).toBe(5)
  })
})

describe('getShopProducts', () => {
  it('returns all pieces with no filters', () => {
    expect(getShopProducts(emptyFilters)).toHaveLength(18)
  })

  it('filters by style, type and colour', () => {
    expect(
      getShopProducts({ ...emptyFilters, styles: ['occasions'] }),
    ).toHaveLength(6)
    expect(
      getShopProducts({ ...emptyFilters, types: ['dresses', 'tops'] }),
    ).toHaveLength(10)
    expect(getShopProducts({ ...emptyFilters, colours: ['green'] })).toHaveLength(
      3,
    )
    expect(
      getShopProducts({
        ...emptyFilters,
        types: ['dresses'],
        colours: ['green'],
      }).map((product) => product.id),
    ).toEqual(['embroidered-kaftan-gown'])
  })

  it('requires every search word to match', () => {
    expect(getShopProducts({ ...emptyFilters, query: 'blue white striped' })).toHaveLength(
      1,
    )
    expect(getShopProducts({ ...emptyFilters, query: 'ankara' })).toHaveLength(3)
    expect(getShopProducts({ ...emptyFilters, query: 'no such piece' })).toHaveLength(
      0,
    )
  })

  it('sorts by name', () => {
    const ascending = getShopProducts({ ...emptyFilters, sort: 'name-asc' })
    const descending = getShopProducts({ ...emptyFilters, sort: 'name-desc' })

    expect(ascending[0].name.localeCompare(ascending.at(-1)!.name)).toBeLessThan(0)
    expect(descending[0].name).toBe(ascending.at(-1)!.name)
  })
})

describe('getAskAboutProductHref', () => {
  it('encodes the product name in the WhatsApp message', () => {
    const href = getAskAboutProductHref('Ankara Peplum Top')
    expect(href).toContain('https://wa.me/')
    expect(href).toContain('Ankara%20Peplum%20Top')
  })
})
