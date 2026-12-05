export const productStyles = [
  { slug: 'everyday', label: 'Everyday' },
  { slug: 'occasions', label: 'Occasions' },
  { slug: 'smart-and-office', label: 'Smart and office' },
] as const

export const productTypes = [
  { slug: 'dresses', label: 'Dresses' },
  { slug: 'tops', label: 'Tops' },
  { slug: 'skirts', label: 'Skirts' },
  { slug: 'trousers', label: 'Trousers' },
  { slug: 'sets-and-jackets', label: 'Sets and jackets' },
] as const

export const productColours = [
  { slug: 'white-and-cream', label: 'White and cream', swatch: '#f2ece1' },
  { slug: 'black', label: 'Black', swatch: '#1a1a1a' },
  { slug: 'blue', label: 'Blue', swatch: '#3f5f88' },
  { slug: 'green', label: 'Green', swatch: '#4b6a53' },
  { slug: 'red', label: 'Red', swatch: '#a83a38' },
  { slug: 'brown-and-tan', label: 'Brown and tan', swatch: '#8b6548' },
  {
    slug: 'ankara-print',
    label: 'Ankara print',
    swatch:
      'linear-gradient(135deg, #b4532a 0 25%, #2f6b4a 25% 50%, #33518c 50% 75%, #a33a36 75% 100%)',
  },
] as const

export const productSorts = [
  { slug: 'featured', label: 'Featured' },
  { slug: 'name-asc', label: 'Name A to Z' },
  { slug: 'name-desc', label: 'Name Z to A' },
] as const

export type StyleSlug = (typeof productStyles)[number]['slug']
export type TypeSlug = (typeof productTypes)[number]['slug']
export type ColourSlug = (typeof productColours)[number]['slug']
export type ShopSort = (typeof productSorts)[number]['slug']

export type ShopFilters = {
  types: TypeSlug[]
  styles: StyleSlug[]
  colours: ColourSlug[]
  query: string
  sort: ShopSort
}

export type Product = {
  id: string
  name: string
  description: string
  image: string
  style: StyleSlug
  type: TypeSlug
  colour: ColourSlug
}

export const products: Product[] = [
  {
    id: 'ankara-wrap-dress',
    name: 'Ankara Wrap Dress',
    description:
      'A bold print with a flattering wrap shape, made for weekends and celebrations.',
    image: '/images/arrival-ankara-wrap-dress.jpg',
    style: 'occasions',
    type: 'dresses',
    colour: 'ankara-print',
  },
  {
    id: 'linen-two-piece-set',
    name: 'Linen Two-Piece Set',
    description:
      'Light, breathable and easy to dress up for brunch or the office.',
    image: '/images/arrival-linen-two-piece-set.jpg',
    style: 'everyday',
    type: 'sets-and-jackets',
    colour: 'white-and-cream',
  },
  {
    id: 'classic-white-shirt',
    name: 'Classic White Shirt',
    description:
      'A crisp everyday staple that pairs with almost anything in your wardrobe.',
    image: '/images/arrival-classic-white-shirt.jpg',
    style: 'everyday',
    type: 'tops',
    colour: 'white-and-cream',
  },
  {
    id: 'satin-slip-skirt',
    name: 'Satin Slip Skirt',
    description:
      'Soft shine and a smooth drape, lovely with a simple top and heels.',
    image: '/images/arrival-satin-slip-skirt.jpg',
    style: 'smart-and-office',
    type: 'skirts',
    colour: 'green',
  },
  {
    id: 'wide-leg-trousers',
    name: 'Tailored Wide-Leg Trousers',
    description:
      'A relaxed, polished fit that moves comfortably from day to evening.',
    image: '/images/arrival-wide-leg-trousers.jpg',
    style: 'smart-and-office',
    type: 'trousers',
    colour: 'brown-and-tan',
  },
  {
    id: 'red-satin-evening-dress',
    name: 'Red Satin Evening Dress',
    description:
      'A fluid red satin dress with thin straps, made for weddings, owambe and special nights out.',
    image: '/images/arrival-lace-evening-gown.jpg',
    style: 'occasions',
    type: 'dresses',
    colour: 'red',
  },
  {
    id: 'ankara-peplum-top',
    name: 'Ankara Peplum Top',
    description:
      'A fitted Ankara-print peplum top in navy, terracotta and gold geometric print.',
    image: '/images/ankara-peplum-top.webp',
    style: 'occasions',
    type: 'tops',
    colour: 'ankara-print',
  },
  {
    id: 'lace-cocktail-dress',
    name: 'Lace Cocktail Dress',
    description: 'A fitted ivory lace cocktail dress with three-quarter sleeves.',
    image: '/images/lace-cocktail-dress.webp',
    style: 'occasions',
    type: 'dresses',
    colour: 'white-and-cream',
  },
  {
    id: 'embroidered-kaftan-gown',
    name: 'Embroidered Kaftan Gown',
    description:
      'A flowing deep green kaftan gown with gold embroidery at the neckline.',
    image: '/images/embroidered-kaftan-gown.webp',
    style: 'occasions',
    type: 'dresses',
    colour: 'green',
  },
  {
    id: 'ankara-midi-skirt',
    name: 'Ankara Midi Skirt',
    description: 'An Ankara-print midi skirt in navy, terracotta and gold.',
    image: '/images/ankara-midi-skirt.webp',
    style: 'occasions',
    type: 'skirts',
    colour: 'ankara-print',
  },
  {
    id: 'navy-pleated-midi-dress',
    name: 'Navy Pleated Midi Dress',
    description: 'A deep navy pleated midi dress with a fitted waist.',
    image: '/images/navy-pleated-midi-dress.webp',
    style: 'smart-and-office',
    type: 'dresses',
    colour: 'blue',
  },
  {
    id: 'black-pencil-skirt',
    name: 'Black Pencil Skirt',
    description: 'A black pencil skirt with a clean, streamlined shape.',
    image: '/images/black-pencil-skirt.webp',
    style: 'smart-and-office',
    type: 'skirts',
    colour: 'black',
  },
  {
    id: 'cream-blazer',
    name: 'Cream Blazer',
    description: 'A relaxed cream blazer that sharpens everyday looks.',
    image: '/images/cream-blazer.webp',
    style: 'smart-and-office',
    type: 'sets-and-jackets',
    colour: 'white-and-cream',
  },
  {
    id: 'satin-camisole-top',
    name: 'Satin Camisole Top',
    description: 'A black satin camisole top with delicate thin straps.',
    image: '/images/satin-camisole-top.webp',
    style: 'smart-and-office',
    type: 'tops',
    colour: 'black',
  },
  {
    id: 'striped-cotton-shirt-dress',
    name: 'Striped Cotton Shirt Dress',
    description:
      'A blue and white striped cotton shirt dress with a belted waist.',
    image: '/images/striped-cotton-shirt-dress.webp',
    style: 'everyday',
    type: 'dresses',
    colour: 'blue',
  },
  {
    id: 'denim-wide-leg-jeans',
    name: 'Denim Wide-Leg Jeans',
    description: 'High-waisted light blue wide-leg denim jeans.',
    image: '/images/denim-wide-leg-jeans.webp',
    style: 'everyday',
    type: 'trousers',
    colour: 'blue',
  },
  {
    id: 'olive-utility-trousers',
    name: 'Olive Utility Trousers',
    description: 'Relaxed olive green utility trousers with side pockets.',
    image: '/images/olive-utility-trousers.webp',
    style: 'everyday',
    type: 'trousers',
    colour: 'green',
  },
  {
    id: 'ribbed-knit-top',
    name: 'Ribbed Knit Top',
    description: 'A soft cream ribbed knit top with short sleeves.',
    image: '/images/ribbed-knit-top.webp',
    style: 'everyday',
    type: 'tops',
    colour: 'white-and-cream',
  },
]

type ShopSearchParams = Record<string, string | string[] | undefined>

function parseList<T extends string>(
  value: string | string[] | undefined,
  options: readonly { slug: T }[],
): T[] {
  if (!value) return []

  const raw = Array.isArray(value) ? value : [value]
  const selected = new Set(
    raw
      .flatMap((entry) => entry.split(','))
      .map((entry) => entry.trim())
      .filter(Boolean),
  )

  return options
    .filter((option) => selected.has(option.slug))
    .map((option) => option.slug)
}

function parseQuery(value: string | string[] | undefined): string {
  const single = Array.isArray(value) ? value[0] : value
  return single ? single.slice(0, 100) : ''
}

function parseSort(value: string | string[] | undefined): ShopSort {
  const single = Array.isArray(value) ? value[0] : value
  return productSorts.find((sort) => sort.slug === single)?.slug ?? 'featured'
}

export function parseShopFilters(params: ShopSearchParams): ShopFilters {
  return {
    types: parseList(params.type, productTypes),
    styles: parseList(params.style, productStyles),
    colours: parseList(params.colour, productColours),
    query: parseQuery(params.q),
    sort: parseSort(params.sort),
  }
}

export function buildShopSearch(filters: ShopFilters): string {
  const params = new URLSearchParams()

  if (filters.types.length > 0) params.set('type', filters.types.join(','))
  if (filters.styles.length > 0) params.set('style', filters.styles.join(','))
  if (filters.colours.length > 0)
    params.set('colour', filters.colours.join(','))

  const query = filters.query.trim()
  if (query) params.set('q', query)
  if (filters.sort !== 'featured') params.set('sort', filters.sort)

  return params.toString()
}

export function countActiveShopFilters(filters: ShopFilters): number {
  return filters.types.length + filters.styles.length + filters.colours.length
}

export function getShopProducts(filters: ShopFilters): Product[] {
  const terms = filters.query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)

  const filtered = products.filter((product) => {
    if (filters.types.length > 0 && !filters.types.includes(product.type))
      return false
    if (filters.styles.length > 0 && !filters.styles.includes(product.style))
      return false
    if (
      filters.colours.length > 0 &&
      !filters.colours.includes(product.colour)
    )
      return false

    if (terms.length > 0) {
      const haystack = `${product.name} ${product.description}`.toLowerCase()
      if (!terms.every((term) => haystack.includes(term))) return false
    }

    return true
  })

  if (filters.sort === 'name-asc')
    return [...filtered].sort((a, b) => a.name.localeCompare(b.name))
  if (filters.sort === 'name-desc')
    return [...filtered].sort((a, b) => b.name.localeCompare(a.name))

  return filtered
}

const WHATSAPP_NUMBER = '2348144280571'

export function getAskAboutProductHref(productName: string) {
  const message = `Hello Ofure's Closet, I would like to ask about: ${productName}\n\nSize: \nMy name: `
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
