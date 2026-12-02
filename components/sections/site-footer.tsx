import { Wordmark } from '@/components/wordmark'

const links = [
  { label: 'Shop', href: '/shop' },
  { label: 'Styles', href: '/#styles' },
  { label: 'New arrivals', href: '/#new-arrivals' },
  { label: 'Size guide', href: '/#size-guide' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Visit', href: '/#visit' },
  { label: 'Bot checks', href: '/trust' },
]

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-3 pb-32 pt-6 sm:px-5 sm:pb-10">
      <div className="flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
        <Wordmark />

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        Images and video are AI-generated illustrations.
      </p>
    </footer>
  )
}
