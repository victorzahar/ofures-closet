import Image from 'next/image'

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
    name: 'Lace Evening Gown',
    description: 'Delicate detailing for weddings, owambe and other special nights out.',
    image: '/images/arrival-lace-evening-gown.jpg',
  },
]

export function NewArrivals() {
  return (
    <section
      id="new-arrivals"
      aria-labelledby="new-arrivals-heading"
      className="mx-auto w-full max-w-6xl pb-12 pt-4 lg:py-12"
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
        A taste of what we bring in every two weeks. Tap Enquire and our team will check your size.
      </p>

      <ul
        tabIndex={0}
        aria-label="New arrivals, scroll sideways to see more"
        className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-3 px-3 pb-2 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:scroll-px-5 sm:px-5 [&::-webkit-scrollbar]:hidden"
      >
        {arrivals.map((item, index) => (
          <li
            key={item.name}
            data-aos="fade-up"
            data-aos-delay={Math.min(index, 3) * 150}
            className="w-[68%] shrink-0 snap-start sm:w-64 lg:w-72"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-neutral-100">
              <Image
                src={item.image}
                alt={`AI-generated illustration of ${item.name}`}
                fill
                sizes="(min-width: 1024px) 18rem, (min-width: 640px) 16rem, 68vw"
                className="object-cover"
              />
            </div>
            <h3 className="mt-3 px-1 text-lg font-medium leading-snug text-foreground">
              {item.name}
            </h3>
            <p className="mt-1 px-1 text-base leading-relaxed text-muted-foreground">
              {item.description}
            </p>
            <a
              href="#enquire"
              className="mt-1 inline-flex min-h-11 items-center px-1 text-sm font-medium text-foreground underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Ask about this piece
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
