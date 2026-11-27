import { EnquireButton } from '@/components/enquire-button'
import { Wordmark } from '@/components/wordmark'

const links = [
  { label: 'Styles', href: '#shop-by-style' },
  { label: 'New arrivals', href: '#new-arrivals' },
  { label: 'Size guide', href: '#size-guide' },
  { label: 'How to order', href: '#how-ordering-works' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Visit', href: '#visit' },
]

export function SiteHeader() {
  return (
    <header className="pointer-events-none sticky top-0 z-50 flex w-full justify-center px-3 py-3">
      <div className="pointer-events-auto flex h-12 w-fit max-w-full items-center gap-5 rounded-full border border-border bg-background/90 pl-5 pr-1.5 shadow-sm backdrop-blur lg:gap-8">
        <Wordmark href="#" />

        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <EnquireButton size="sm" />
      </div>
    </header>
  )
}
