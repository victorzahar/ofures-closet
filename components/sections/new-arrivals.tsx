const arrivals = [
  {
    name: 'Ankara Wrap Dress',
    description: 'A bold print with a flattering wrap shape, made for weekends and celebrations.',
  },
  {
    name: 'Linen Two-Piece Set',
    description: 'Light, breathable and easy to dress up for brunch or the office.',
  },
  {
    name: 'Classic White Shirt',
    description: 'A crisp everyday staple that pairs with almost anything in your wardrobe.',
  },
  {
    name: 'Satin Slip Skirt',
    description: 'Soft shine and a smooth drape, lovely with a simple top and heels.',
  },
  {
    name: 'Tailored Wide-Leg Trousers',
    description: 'A relaxed, polished fit that moves comfortably from day to evening.',
  },
  {
    name: 'Lace Evening Gown',
    description: 'Delicate detailing for weddings, owambe and other special nights out.',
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

      <ul
        tabIndex={0}
        aria-label="New arrivals, scroll sideways to see more"
        className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-3 px-3 pb-2 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:scroll-px-5 sm:px-5 [&::-webkit-scrollbar]:hidden"
      >
        {arrivals.map((item, index) => (
          <li
            key={item.name}
            data-aos="fade-up"
            data-aos-delay={Math.min(index, 2) * 150}
            className="w-[68%] shrink-0 snap-start sm:w-64 lg:w-72"
          >
            <div
              role="img"
              aria-label={`Placeholder photo for ${item.name}`}
              className="aspect-[4/5] w-full rounded-3xl bg-neutral-100"
            />
            <h3 className="mt-3 px-1 text-lg font-medium leading-snug text-foreground">
              {item.name}
            </h3>
            <p className="mt-1 px-1 text-base leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
