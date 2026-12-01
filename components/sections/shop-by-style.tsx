import Image from 'next/image'

import { Carousel } from '@/components/carousel'
import { styles } from '@/lib/catalogue'

export function ShopByStyle() {
  return (
    <section
      id="shop-by-style"
      aria-labelledby="shop-by-style-heading"
      className="mx-auto w-full max-w-6xl py-12"
    >
      <Carousel
        label="Shop by style, swipe or use the arrow buttons"
        heading={
          <h2
            data-aos="fade-up"
            id="shop-by-style-heading"
            className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Shop by style
          </h2>
        }
      >
        {styles.map((style, index) => (
          <li
            key={style.id}
            data-aos="fade-up"
            data-aos-delay={index * 150}
            className="w-[68%] shrink-0 snap-start sm:w-[45%] lg:w-[calc((100%-1.5rem)/3)]"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-neutral-100">
              <Image
                src={style.image}
                alt={style.alt}
                fill
                sizes="(min-width: 1152px) 368px, (min-width: 640px) 45vw, 68vw"
                className="object-cover object-top"
              />
            </div>
            <h3 className="mt-3 px-1 text-lg font-medium leading-snug text-foreground">
              {style.title}
            </h3>
          </li>
        ))}
      </Carousel>
    </section>
  )
}
