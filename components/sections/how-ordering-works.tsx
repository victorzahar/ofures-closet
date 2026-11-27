'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  'Tap Enquire and tell us the item and your size.',
  'Our team checks and replies with the price and the delivery fee.',
  'We confirm your order and arrange delivery: a rider inside Benin City, or a dispatch company for other cities.',
]

const HEADER_OFFSET = 80
const BOTTOM_GAP = 16

export function HowOrderingWorks() {
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-step]', wrapper)
        const badges = items.map(
          (item) => item.querySelector<HTMLElement>('[data-step-badge]')!,
        )
        const segments = gsap.utils.toArray<HTMLElement>('[data-segment]', wrapper)
        const fills = segments.map(
          (segment) => segment.querySelector<HTMLElement>('[data-segment-fill]')!,
        )

        const litStyle = getComputedStyle(badges[0])
        const litBadge = litStyle.backgroundColor
        const litNumber = litStyle.color
        const unlitStyle = getComputedStyle(badges[1])
        const unlitBadge = unlitStyle.backgroundColor
        const unlitNumber = unlitStyle.color

        const layoutSegments = () => {
          segments.forEach((segment, index) => {
            const from = badges[index]
            const to = badges[index + 1]
            const fromItem = items[index]
            const toItem = items[index + 1]
            const top = fromItem.offsetTop + from.offsetTop + from.offsetHeight
            const bottom = toItem.offsetTop + to.offsetTop
            segment.style.top = `${top}px`
            segment.style.height = `${Math.max(0, bottom - top)}px`
            segment.style.left = `${
              fromItem.offsetLeft + from.offsetLeft + from.offsetWidth / 2 - 1
            }px`
          })
        }

        layoutSegments()
        ScrollTrigger.addEventListener('refreshInit', layoutSegments)

        gsap.set(badges.slice(1), {
          backgroundColor: unlitBadge,
          color: unlitNumber,
        })
        gsap.set(fills, { scaleY: 0, transformOrigin: 'top' })

        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: wrapper,
            start: () =>
              `top ${Math.min(
                HEADER_OFFSET,
                window.innerHeight - wrapper.offsetHeight - BOTTOM_GAP,
              )}px`,
            end: '+=150%',
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        timeline.to({}, { duration: 0.3 })
        for (let index = 0; index < fills.length; index += 1) {
          timeline.to(fills[index], { scaleY: 1, duration: 1 })
          timeline.to(
            badges[index + 1],
            { backgroundColor: litBadge, color: litNumber, duration: 0.4 },
            '>',
          )
        }
        timeline.to({}, { duration: 0.6 })

        return () => {
          ScrollTrigger.removeEventListener('refreshInit', layoutSegments)
        }
      })

      return () => mm.revert()
    }, wrapper)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="how-ordering-works"
      aria-labelledby="how-ordering-works-heading"
      className="mx-auto w-full max-w-6xl px-3 py-12 sm:px-5"
    >
      <div ref={wrapperRef}>
        <h2
          data-aos="fade-up"
          id="how-ordering-works-heading"
          className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
        >
          How ordering works
        </h2>

        <ol className="relative mt-6 flex flex-col gap-3 sm:max-w-2xl">
          {steps.map((step, index) => (
            <li
              key={step}
              data-step
              data-aos="fade-right"
              data-aos-delay={index * 150}
              className="relative flex items-start gap-4 rounded-3xl bg-neutral-100 p-5"
            >
              <span
                data-step-badge
                aria-hidden="true"
                className={`relative flex size-10 shrink-0 items-center justify-center rounded-full text-base font-medium motion-reduce:bg-primary motion-reduce:text-primary-foreground ${
                  index === 0
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-neutral-200 text-foreground'
                }`}
              >
                {index + 1}
              </span>
              <p className="pt-1.5 text-lg leading-relaxed text-foreground">
                {step}
              </p>
            </li>
          ))}

          {steps.slice(0, -1).map((step) => (
            <span
              key={step}
              data-segment
              aria-hidden="true"
              className="pointer-events-none absolute z-[1] hidden w-0.5 bg-neutral-300 motion-safe:block"
            >
              <span
                data-segment-fill
                className="block size-full origin-top bg-primary"
              />
            </span>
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
      </div>
    </section>
  )
}
