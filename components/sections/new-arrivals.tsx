import Image from 'next/image'

import { AiBadge } from '@/components/ai-badge'
import { Carousel } from '@/components/carousel'
import { EnquireButton } from '@/components/enquire-button'

const arrivals = [
  {
    name: 'Ankara Wrap Dress',
    description: 'A bold print with a flattering wrap shape, made for weekends and celebrations.',
    image: '/images/arrival-ankara-wrap-dress.jpg',
  },
  {
    name: 'Linen Two-Piece Set',
    description: 'Light, breathable and easy to dress up for brunch or the office.',
    image: '/images/arrival-linen-two-piece-set.jpg',
  },
  {
    name: 'Classic White Shirt',
    description: 'A crisp everyday staple that pairs with almost anything in your wardrobe.',
    image: '/images/arrival-classic-white-shirt.jpg',
  },
  {
    name: 'Satin Slip Skirt',
    description: 'Soft shine and a smooth drape, lovely with a simple top and heels.',
    image: '/images/arrival-satin-slip-skirt.jpg',
  },
  {
    name: 'Tailored Wide-Leg Trousers',
    description: 'A relaxed, polished fit that moves comfortably from day to evening.',
    image: '/images/arrival-wide-leg-trousers.jpg',
  },
  {
    name: 'Red Satin Evening Dress',
    description: 'A fluid red satin dress with thin straps, made for weddings, owambe and special nights out.',
    image: '/images/arrival-lace-evening-gown.jpg',
  },
]

export function NewArrivals() {
  return (
    <section
      id="new-arrivals"
      aria-labelledby="new-arrivals-heading"
      className="mx-auto w-full max-w-6xl py-12"
    >
      <h2
        data-aos="fade-up"
        id="new-arrivals-heading"
        className="px-3 text-3xl font-semibold tracking-tight text-foreground sm:px-5 sm:text-4xl"
      >
        New arrivals
      </h2>
      <p
        data-aos="fade-up"
        data-aos-delay="100"
        className="mt-2 max-w-xl px-3 text-base leading-relaxed text-muted-foreground sm:px-5"
      >
        Sample pieces shown as AI-generated illustrations. Tap Enquire and our
        team will check what we have and your size.
      </p>

      <div className="mt-6">
        <Carousel
          label="New arrivals"
          listClassName="lg:grid lg:snap-none lg:grid-cols-3 lg:gap-6 lg:overflow-visible"
          controlsClassName="lg:hidden"
        >
          {arrivals.map((item, index) => (
            <li
              key={item.name}
              data-aos="fade-up"
              data-aos-delay={Math.min(index, 3) * 150}
              className="flex w-[68%] shrink-0 snap-start flex-col sm:w-[45%] lg:w-auto"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-neutral-100">
                <Image
                  src={item.image}
                  alt={`AI-generated illustration of ${item.name}`}
                  fill
                  sizes="(min-width: 1024px) 370px, (min-width: 640px) 45vw, 68vw"
                  className="object-cover"
                />
                <AiBadge />
              </div>
              <div className="flex flex-1 flex-col px-1">
                <h3 className="mt-3 text-lg font-medium leading-snug text-foreground">
                  {item.name}
                </h3>
                <p className="mt-1 line-clamp-3 text-base leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <div className="mt-auto pt-4">
                  <EnquireButton>
                    Ask about this piece
                    <span className="sr-only">, {item.name}</span>
                  </EnquireButton>
                </div>
              </div>
            </li>
          ))}
        </Carousel>
      </div>
    </section>
  )
}
