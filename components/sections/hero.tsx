import { HeroVideo } from '@/components/sections/hero-video'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex h-[calc(100svh-5rem)] min-h-[32rem] w-full flex-col justify-end overflow-hidden bg-neutral-100"
    >
      <HeroVideo />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 via-black/60 to-transparent"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 pb-8 sm:px-8 sm:pb-12 lg:px-12 lg:[&>*]:max-w-[26rem]">
        <h1
          data-aos="fade-up"
          id="hero-heading"
          className="text-3xl font-semibold leading-[1.1] tracking-tight text-balance text-white sm:text-5xl lg:text-4xl xl:text-[2.6rem]"
        >
          Stylish clothes from Ofure&apos;s Closet, Akpakpava, Benin City
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-base leading-relaxed text-white/85 sm:text-lg"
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
            'h-14 w-full rounded-full bg-white px-8 text-lg font-medium text-neutral-950 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.5)] hover:bg-white/90 sm:w-fit sm:min-w-56',
          )}
        >
          Enquire
        </a>
      </div>
    </section>
  )
}
