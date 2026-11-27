import { EnquireButton } from '@/components/enquire-button'
import { HeroMedia } from '@/components/sections/hero-media'

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex h-[calc(100svh-4.5rem)] min-h-[32rem] w-full flex-col justify-end overflow-hidden bg-neutral-100 lg:block lg:h-auto lg:min-h-0 lg:overflow-visible lg:bg-cream"
    >
      <div className="contents lg:mx-auto lg:grid lg:max-w-6xl lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-12 lg:py-12">
        <HeroMedia />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-black/70 via-black/60 via-45% to-transparent lg:hidden"
        />

        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 pb-20 [text-shadow:0_1px_10px_rgb(0_0_0/0.55)] sm:px-8 sm:[&>*]:max-w-xl lg:order-1 lg:mx-0 lg:gap-6 lg:px-0 lg:pb-0 lg:[text-shadow:none]">
          <p
            data-aos="fade-up"
            className="text-sm font-medium text-white/90 lg:text-muted-foreground"
          >
            Clothing boutique · Akpakpava, Benin City
          </p>

          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            id="hero-heading"
            className="text-4xl font-semibold leading-[1.05] tracking-tight text-balance text-white sm:text-5xl lg:text-6xl lg:text-foreground"
          >
            Stylish clothes, picked with care.
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-base leading-relaxed text-white/90 sm:text-lg lg:text-muted-foreground"
          >
            Welcome to our little corner of Akpakpava. Come and find outfits you
            will love, picked with care and a warm hello from Ofure.
          </p>

          <div data-aos="fade-up" data-aos-delay="300" className="lg:pt-2">
            <EnquireButton className="w-full ring-1 ring-white sm:w-fit lg:ring-0" />
          </div>
        </div>
      </div>
    </section>
  )
}
