import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-3 pb-10 pt-4 sm:px-5">
      <div
        data-aos="fade-up"
        className="flex flex-col gap-6 rounded-3xl bg-neutral-100 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
      >
        <div className="flex flex-col gap-1">
          <p className="text-xl font-semibold tracking-tight text-foreground">
            Ofure&apos;s Closet
          </p>
          <p className="text-base text-muted-foreground">
            Akpakpava Road, Benin City
          </p>
        </div>

        <a
          href="#enquire"
          className={cn(
            buttonVariants({ size: 'lg' }),
            'h-14 w-full rounded-full bg-primary px-8 text-lg font-medium text-primary-foreground shadow-[0_10px_24px_-8px_rgba(0,0,0,0.5)] hover:bg-primary/90 sm:w-fit sm:min-w-56',
          )}
        >
          Enquire
        </a>
      </div>

      <p
        data-aos="fade-up"
        data-aos-delay="100"
        className="mt-5 px-1 text-sm text-muted-foreground"
      >
        Images and video are AI-generated illustrations.
      </p>
    </footer>
  )
}
