const steps = [
  'Tap Enquire and tell us the item and your size.',
  'We check and reply with the price and delivery fee.',
  'We confirm your order and arrange delivery.',
]

export function HowOrderingWorks() {
  return (
    <section
      id="how-ordering-works"
      aria-labelledby="how-ordering-works-heading"
      className="mx-auto w-full max-w-6xl px-3 py-10 sm:px-5"
    >
      <h2
        data-aos="fade-up"
        id="how-ordering-works-heading"
        className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
      >
        How ordering works
      </h2>

      <ol className="mt-5 flex flex-col sm:max-w-2xl">
        {steps.map((step, index) => (
          <li
            key={step}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className={`relative flex items-start gap-3 ${
              index < steps.length - 1
                ? 'pb-4 before:absolute before:left-[15px] before:top-8 before:bottom-0 before:w-px before:bg-neutral-300'
                : ''
            }`}
          >
            <span
              aria-hidden="true"
              className="relative flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground"
            >
              {index + 1}
            </span>
            <p className="pt-1 text-base leading-relaxed text-foreground">
              {step}
            </p>
          </li>
        ))}
      </ol>

      <p
        data-aos="fade-up"
        data-aos-delay="150"
        className="mt-4 text-sm leading-relaxed text-muted-foreground sm:max-w-2xl"
      >
        Delivery: a rider inside Benin City, or a dispatch company for other
        cities. Payment on delivery is possible for some orders in Benin City,
        decided by our team.
      </p>
    </section>
  )
}
