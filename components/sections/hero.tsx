import Image from 'next/image'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-3 pb-12 pt-4 sm:px-5 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-8"
    >
      <div className="flex flex-col gap-4 px-1">
        <h1
          data-aos="fade-up"
          id="hero-heading"
          className="text-4xl font-semibold leading-[1.1] tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl"
        >
          Stylish clothes from Ofure&apos;s Closet, Akpakpava, Benin City
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-lg leading-relaxed text-muted-foreground"
        >
          Welcome to our little corner of Akpakpava. Come and find outfits you
          will love, picked with care and a warm hello from Ofure.
        </p>

        <a
          data-aos="fade-up"
          data-aos-delay="200"
          href="#enquire"
          className={cn(
            buttonVariants({ size: 'lg' }),
            'h-14 w-full rounded-full bg-primary px-8 text-lg font-medium text-primary-foreground shadow-[0_10px_24px_-8px_rgba(0,0,0,0.5)] hover:bg-primary/90 sm:w-fit sm:min-w-56',
          )}
        >
          Enquire
        </a>
      </div>

      <div
        data-aos="zoom-in"
        className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-neutral-100 lg:aspect-[5/6]"
      >
        <Image
          src="/images/hero.jpg"
          alt="AI-generated illustration of a woman in a printed dress standing in a boutique"
          fill
          priority
          sizes="(min-width: 1152px) 560px, (min-width: 1024px) 50vw, 100vw"
          className="object-cover object-top"
        />
      </div>
    </section>
  )
}
