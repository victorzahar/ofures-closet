const steps = [
  'Tap Enquire and tell us the item and your size.',
  'Our team checks and replies with the price and the delivery fee.',
  'We confirm your order and arrange delivery: a rider inside Benin City, or a dispatch company for other cities.',
]

export function HowOrderingWorks() {
  return (
    <section
      id="how-ordering-works"
      aria-labelledby="how-ordering-works-heading"
      className="mx-auto w-full max-w-6xl px-3 py-12 sm:px-5"
    >
      <h2
        data-aos="fade-up"
        id="how-ordering-works-heading"
        className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
      >
        How ordering works
      </h2>

      <ol className="mt-6 flex flex-col gap-3 sm:max-w-2xl">
        {steps.map((step, index) => (
          <li
            key={step}
            data-aos="fade-right"
            data-aos-delay={index * 150}
            className="flex items-start gap-4 rounded-3xl bg-neutral-100 p-5"
          >
            <span
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-base font-medium text-primary-foreground"
            >
              {index + 1}
            </span>
            <p className="pt-1.5 text-lg leading-relaxed text-foreground">
              {step}
            </p>
          </li>
        ))}
      </ol>

      <p
        data-aos="fade-up"
        data-aos-delay="100"
        className="mt-5 text-base leading-relaxed text-muted-foreground sm:max-w-2xl"
      >
        Payment on delivery is possible for some orders in Benin City. Our team
        decides when they confirm your order.
      </p>
    </section>
  )
}
