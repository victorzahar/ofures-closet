import { products } from '@/lib/products'

/**
 * One list of the pieces and styles shown on the page. The sections, the
 * "My picks" bar and the rule checks all read from here.
 *
 * These are sample illustrations. Nothing here says a piece is in stock.
 */
export type Piece = {
  id: string
  name: string
  description: string
  image: string
  alt: string
}

// The home page carousel stays with the original six pieces. The shop page
// reads the full product list separately.
export const arrivals: Piece[] = products
  .slice(0, 6)
  .map(({ id, name, description, image }) => ({
    id,
    name,
    description,
    image,
    alt: `AI-generated illustration of ${name}`,
  }))

export type Style = {
  id: 'everyday' | 'occasions' | 'smart'
  title: string
  blurb: string
  image: string
  alt: string
}

export const styles: Style[] = [
  {
    id: 'everyday',
    title: 'Everyday',
    blurb: 'Easy pieces for errands, brunch and days that move fast.',
    image: '/images/style-everyday.jpg',
    alt: 'AI-generated illustration of a woman in a white shirt and olive trousers',
  },
  {
    id: 'occasions',
    title: 'Occasions',
    blurb: 'Dresses and prints for weddings, owambe and celebrations.',
    image: '/images/style-occasion.jpg',
    alt: 'AI-generated illustration of a woman in an Ankara-print gown at a wedding',
  },
  {
    id: 'smart',
    title: 'Smart and office',
    blurb: 'Clean tailoring for work, meetings and days you need to look sharp.',
    image: '/images/style-smart.jpg',
    alt: 'AI-generated illustration of a woman in a beige suit on a Benin City street',
  },
]
