import { MapPin } from 'lucide-react'

import { EnquireButton } from '@/components/enquire-button'

const openingHours = 'Monday to Saturday, 9am to 6pm. Closed on Sundays.'

const mapUrl =
  'https://www.google.com/maps/search/?api=1&query=Ofure%27s%20Closet%20Akpakpava%20Road%20Benin%20City'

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

          {openingHours ? (
            <p className="text-base leading-relaxed text-muted-foreground">
              {openingHours}
            </p>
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
            Open in Google Maps
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
