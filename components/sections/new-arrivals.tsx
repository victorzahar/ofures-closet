import Image from 'next/image'

import { Carousel } from '@/components/carousel'
import { EnquireButton } from '@/components/enquire-button'
import { SaveButton } from '@/components/save-button'
import { products } from '@/lib/products'

export function NewArrivals() {
  return (
    <section
      id="new-arrivals"
      aria-labelledby="new-arrivals-heading"
      className="mx-auto w-full max-w-6xl py-12"
    >
      <Carousel
        label="New arrivals"
        listClassName="lg:grid lg:snap-none lg:grid-cols-3 lg:gap-6 lg:overflow-visible"
        controlsClassName="lg:hidden"
        heading={
          <h2
            data-aos="fade-up"
            id="new-arrivals-heading"
            className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            New arrivals
          </h2>
        }
        intro={
          <p
            data-aos="fade-up"
            data-aos-delay="60"
            className="mt-2 max-w-xl px-3 text-base leading-relaxed text-muted-foreground sm:px-5"
          >
            Sample pieces shown as AI-generated illustrations. Tap Enquire and
            our team will check what we have and your size.
          </p>
        }
      >
        {products.map((item, index) => (
          <li
            key={item.id}
            data-aos="fade-up"
            data-aos-delay={Math.min(index, 3) * 60}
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
              <SaveButton id={item.id} name={item.name} />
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

      <div
        data-aos="fade-up"
        className="mt-8 flex justify-center px-3 sm:px-5"
      >
        <EnquireButton href="/shop" variant="outline">
          View all pieces
        </EnquireButton>
      </div>
    </section>
  )
}
