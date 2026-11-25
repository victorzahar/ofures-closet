import { ArrowRight } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-5 pb-12 pt-10 md:grid md:grid-cols-2 md:items-center md:gap-12 md:px-8 md:py-16"
    >
      <div className="flex flex-col gap-5">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-foreground">
          <span className="mr-2 inline-block h-px w-8 bg-accent align-middle" />
          Clothing boutique
        </p>

        <h1
          id="hero-heading"
          className="font-heading text-4xl font-semibold leading-tight text-balance text-primary sm:text-5xl"
        >
          Stylish clothes from Ofure&apos;s Closet, Akpakpava, Benin City
        </h1>

        <p className="text-lg leading-relaxed text-muted-foreground">
          Welcome to our little corner of Akpakpava. Come and find outfits you
          will love, picked with care and a warm hello from Ofure.
        </p>

        <a
          href="#enquire"
          className={cn(
            buttonVariants({ size: 'lg' }),
            'mt-2 h-14 w-full rounded-full bg-primary px-8 text-lg font-semibold text-primary-foreground shadow-md hover:bg-primary/90 sm:w-fit',
          )}
        >
          Enquire
          <ArrowRight aria-hidden="true" className="size-5 text-accent" />
        </a>
      </div>

      <div
        role="img"
        aria-label="Placeholder for the main Ofure's Closet image"
        className="aspect-[4/5] w-full rounded-[2rem] bg-neutral-300 ring-4 ring-accent/60 ring-offset-4 ring-offset-background"
      />
    </section>
  )
}
