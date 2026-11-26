import Image from 'next/image'

const styles = [
  {
    title: 'Everyday',
    image: '/images/style-everyday.jpg',
    alt: 'AI-generated illustration of a woman in a white shirt and olive trousers',
  },
  {
    title: 'Occasions',
    image: '/images/style-occasion.jpg',
    alt: 'AI-generated illustration of a woman in an Ankara-print gown at a wedding',
  },
  {
    title: 'Smart and office',
    image: '/images/style-smart.jpg',
    alt: 'AI-generated illustration of a woman in a beige suit on a Benin City street',
  },
]

export function ShopByStyle() {
  return (
    <section
      id="shop-by-style"
      aria-labelledby="shop-by-style-heading"
      className="mx-auto w-full max-w-6xl pb-12 pt-4 lg:py-12"
    >
      <h2
        data-aos="fade-up"
        id="shop-by-style-heading"
        className="px-3 text-3xl font-semibold tracking-tight text-foreground sm:px-5 sm:text-4xl"
      >
        Shop by style
      </h2>

      <ul
        tabIndex={0}
        aria-label="Shop by style, scroll sideways to see more"
        className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-3 px-3 pb-2 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:grid sm:snap-none sm:grid-cols-3 sm:overflow-visible sm:px-5 [&::-webkit-scrollbar]:hidden"
      >
        {styles.map((style, index) => (
          <li
            key={style.title}
            data-aos="fade-up"
            data-aos-delay={index * 150}
            className="w-[68%] shrink-0 snap-start sm:w-auto"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-neutral-100">
              <Image
                src={style.image}
                alt={style.alt}
                fill
                sizes="(min-width: 1152px) 368px, (min-width: 640px) 33vw, 68vw"
                className="object-cover object-top"
              />
            </div>
            <h3 className="mt-3 px-1 text-lg font-medium leading-snug text-foreground">
              {style.title}
            </h3>
          </li>
        ))}
      </ul>
    </section>
  )
}
