import { MapPin } from 'lucide-react'

import { EnquireButton } from '@/components/enquire-button'

const openingHours: { days: string; hours: string }[] = []

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Ofure's Closet, Akpakpava Road, Benin City",
)}`

export function VisitTheShop() {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="mx-auto w-full max-w-6xl px-3 pb-6 pt-12 sm:px-5"
    >
      <div
        data-aos="fade-up"
        className="flex flex-col gap-8 rounded-3xl bg-neutral-100 p-6 sm:p-10"
      >
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">
            Visit the shop
          </p>
          <h2
            id="visit-heading"
            className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Ofure&apos;s Closet
          </h2>
          <address className="text-lg leading-relaxed text-foreground not-italic">
            Akpakpava Road, Benin City
          </address>

          {openingHours.length > 0 ? (
            <dl className="mt-2 grid max-w-sm grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-base">
              {openingHours.map((row) => (
                <div key={row.days} className="contents">
                  <dt className="text-muted-foreground">{row.days}</dt>
                  <dd className="text-foreground">{row.hours}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <EnquireButton className="w-full sm:w-fit" />
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-foreground/20 bg-background px-7 text-base font-medium whitespace-nowrap text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-fit"
          >
            <MapPin aria-hidden="true" className="size-4" />
            Open map
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
