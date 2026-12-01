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

export const arrivals: Piece[] = [
  {
    id: 'ankara-wrap-dress',
    name: 'Ankara Wrap Dress',
    description:
      'A bold print with a flattering wrap shape, made for weekends and celebrations.',
    image: '/images/arrival-ankara-wrap-dress.jpg',
    alt: 'AI-generated illustration of the Ankara Wrap Dress',
  },
  {
    id: 'linen-two-piece-set',
    name: 'Linen Two-Piece Set',
    description: 'Light, breathable and easy to dress up for brunch or the office.',
    image: '/images/arrival-linen-two-piece-set.jpg',
    alt: 'AI-generated illustration of the Linen Two-Piece Set',
  },
  {
    id: 'classic-white-shirt',
    name: 'Classic White Shirt',
    description:
      'A crisp everyday staple that pairs with almost anything in your wardrobe.',
    image: '/images/arrival-classic-white-shirt.jpg',
    alt: 'AI-generated illustration of the Classic White Shirt',
  },
  {
    id: 'satin-slip-skirt',
    name: 'Satin Slip Skirt',
    description: 'Soft shine and a smooth drape, lovely with a simple top and heels.',
    image: '/images/arrival-satin-slip-skirt.jpg',
    alt: 'AI-generated illustration of the Satin Slip Skirt',
  },
  {
    id: 'wide-leg-trousers',
    name: 'Tailored Wide-Leg Trousers',
    description:
      'A relaxed, polished fit that moves comfortably from day to evening.',
    image: '/images/arrival-wide-leg-trousers.jpg',
    alt: 'AI-generated illustration of the Tailored Wide-Leg Trousers',
  },
  {
    id: 'red-satin-evening-dress',
    name: 'Red Satin Evening Dress',
    description:
      'A fluid red satin dress with thin straps, made for weddings, owambe and special nights out.',
    image: '/images/arrival-lace-evening-gown.jpg',
    alt: 'AI-generated illustration of the Red Satin Evening Dress',
  },
]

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
