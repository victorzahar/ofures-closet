export const productStyles = [
  { slug: 'everyday', label: 'Everyday' },
  { slug: 'occasions', label: 'Occasions' },
  { slug: 'smart-and-office', label: 'Smart and office' },
] as const

export type StyleSlug = (typeof productStyles)[number]['slug']

export type ShopFilter = 'all' | StyleSlug

export type Product = {
  id: string
  name: string
  description: string
  image: string
  style: StyleSlug
}

export const products: Product[] = [
  {
    id: 'ankara-wrap-dress',
    name: 'Ankara Wrap Dress',
    description:
      'A bold print with a flattering wrap shape, made for weekends and celebrations.',
    image: '/images/arrival-ankara-wrap-dress.jpg',
    style: 'occasions',
  },
  {
    id: 'linen-two-piece-set',
    name: 'Linen Two-Piece Set',
    description:
      'Light, breathable and easy to dress up for brunch or the office.',
    image: '/images/arrival-linen-two-piece-set.jpg',
    style: 'everyday',
  },
  {
    id: 'classic-white-shirt',
    name: 'Classic White Shirt',
    description:
      'A crisp everyday staple that pairs with almost anything in your wardrobe.',
    image: '/images/arrival-classic-white-shirt.jpg',
    style: 'everyday',
  },
  {
    id: 'satin-slip-skirt',
    name: 'Satin Slip Skirt',
    description:
      'Soft shine and a smooth drape, lovely with a simple top and heels.',
    image: '/images/arrival-satin-slip-skirt.jpg',
    style: 'smart-and-office',
  },
  {
    id: 'tailored-wide-leg-trousers',
    name: 'Tailored Wide-Leg Trousers',
    description:
      'A relaxed, polished fit that moves comfortably from day to evening.',
    image: '/images/arrival-wide-leg-trousers.jpg',
    style: 'smart-and-office',
  },
  {
    id: 'red-satin-evening-dress',
    name: 'Red Satin Evening Dress',
    description:
      'A fluid red satin dress with thin straps, made for weddings, owambe and special nights out.',
    image: '/images/arrival-lace-evening-gown.jpg',
    style: 'occasions',
  },
]

export function parseShopFilter(value?: string): ShopFilter {
  const match = productStyles.find((style) => style.slug === value)
  return match ? match.slug : 'all'
}

const WHATSAPP_NUMBER = '2348144280571'

export function getAskAboutProductHref(productName: string) {
  const message = `Hello Ofure's Closet, I would like to ask about: ${productName}\n\nSize: \nMy name: `
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
