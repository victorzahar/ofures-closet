'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { useEffect, useRef } from 'react'

import { AiBadge } from '@/components/ai-badge'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

const lines = [
  'Picked with care in Akpakpava.',
  'For every day.',
  'For every occasion.',
]

export function StoryScene() {
  const sceneRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-story-line]')

        gsap.set(items, { autoAlpha: 0, y: 24 })

        const timeline = gsap.timeline({
          defaults: { ease: 'power1.inOut' },
          scrollTrigger: {
            trigger: sceneRef.current,
            start: 'top top',
            end: () => (window.innerWidth < 768 ? '+=50%' : '+=100%'),
            pin: true,
            scrub: 0.3,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        items.forEach((item, index) => {
          timeline.to(item, { autoAlpha: 1, y: 0, duration: 0.5 })
          if (index < items.length - 1) {
            timeline.to(item, { autoAlpha: 0, y: -24, duration: 0.5 }, '+=0.25')
          }
        })
        timeline.to({}, { duration: 0.3 })
      })

      return () => mm.revert()
    }, sceneRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sceneRef}
      id="story"
      aria-label="Our story"
      className="relative flex h-lvh w-full items-center justify-center overflow-hidden bg-black"
    >
      <Image
        src="/images/style-smart.jpg"
        alt="AI-generated illustration of a woman in a beige suit on a Benin City street"
        fill
        sizes="100vw"
        className="object-cover object-top"
      />
      <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
      <AiBadge className="bottom-6 left-3 top-auto" />

      <div className="relative z-10 grid w-full max-w-3xl place-items-center gap-6 px-6 text-center">
        {lines.map((line) => (
          <p
            key={line}
            data-story-line
            className="text-balance text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl motion-safe:col-start-1 motion-safe:row-start-1"
          >
            {line}
          </p>
        ))}
      </div>
    </section>
  )
}
