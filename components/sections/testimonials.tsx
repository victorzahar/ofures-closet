import { approvedTestimonials } from '@/lib/testimonials'

export function Testimonials() {
  if (approvedTestimonials.length === 0) return null

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="mx-auto w-full max-w-6xl px-3 py-12 sm:px-5"
    >
      <h2
        data-aos="fade-up"
        id="testimonials-heading"
        className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
      >
        In their words
      </h2>
      <p
        data-aos="fade-up"
        data-aos-delay="60"
        className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground"
      >
        Real comments from customers, shared with their permission.
      </p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {approvedTestimonials.map((testimonial, index) => (
          <li
            key={testimonial.id}
            data-aos="fade-up"
            data-aos-delay={Math.min(index, 3) * 60}
            className="flex flex-col rounded-3xl bg-neutral-100 p-6"
          >
            <blockquote className="text-lg leading-relaxed text-foreground">
              “{testimonial.quote}”
            </blockquote>
            <p className="mt-auto pt-4 text-sm font-medium text-muted-foreground">
              {testimonial.name}
              {testimonial.location ? `, ${testimonial.location}` : ''}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
