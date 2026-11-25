import { MapPin } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const thumbnails = [1, 2, 3, 4, 5]

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-3 pb-12 pt-4 sm:px-5 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-8"
    >
      <div className="flex flex-col gap-3">
        <div
          role="img"
          aria-label="Placeholder for the main Ofure's Closet image"
          className="aspect-[4/5] w-full rounded-3xl bg-neutral-300 lg:aspect-[5/6]"
        />

        <div aria-hidden="true" className="flex gap-2 overflow-hidden">
          {thumbnails.map((item) => (
            <div
              key={item}
              className={cn(
                'aspect-square flex-1 rounded-xl bg-neutral-200',
                item === 1 && 'ring-2 ring-primary ring-offset-2',
              )}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-5 px-1">
        <p className="flex items-center gap-1.5 text-base font-medium text-muted-foreground">
          <MapPin aria-hidden="true" className="size-4 text-accent" />
          Akpakpava, Benin City
        </p>

        <h1
          id="hero-heading"
          className="text-4xl font-semibold leading-[1.1] tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl"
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
            'mt-1 h-14 w-full rounded-full bg-primary px-8 text-lg font-medium text-primary-foreground shadow-[0_8px_20px_-6px_rgba(20,56,42,0.55)] hover:bg-primary/90 sm:w-fit sm:min-w-56',
          )}
        >
          Enquire
        </a>
      </div>
    </section>
  )
}
