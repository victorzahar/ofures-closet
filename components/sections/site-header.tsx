'use client'

import { Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'

import { EnquireButton } from '@/components/enquire-button'
import { Wordmark } from '@/components/wordmark'
import { cn } from '@/lib/utils'

type NavLink = { label: string; href: string; sectionId?: string }

const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Styles', href: '/#styles', sectionId: 'styles' },
  { label: 'Size guide', href: '/#size-guide', sectionId: 'size-guide' },
  { label: 'How to order', href: '/#how-to-order', sectionId: 'how-to-order' },
  { label: 'FAQ', href: '/#faq', sectionId: 'faq' },
  { label: 'Visit', href: '/#visit', sectionId: 'visit' },
]

const sectionIds = navLinks.flatMap((link) => (link.sectionId ? [link.sectionId] : []))

const focusableSelector = 'a[href], button:not([disabled])'

const currentLinkClass =
  'aria-[current=page]:font-semibold aria-[current=page]:text-foreground aria-[current=page]:underline aria-[current=page]:underline-offset-4 aria-[current=location]:font-semibold aria-[current=location]:text-foreground aria-[current=location]:underline aria-[current=location]:underline-offset-4'

const desktopLinkClass = `text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${currentLinkClass}`

const mobileLinkClass = `flex min-h-12 items-center border-b border-border text-lg text-foreground transition-colors hover:bg-muted focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring ${currentLinkClass}`

function getAriaCurrent(link: NavLink, pathname: string, activeSection?: string) {
  if (link.sectionId) {
    return pathname === '/' && activeSection === link.sectionId ? 'location' : undefined
  }
  if (link.href === '/') {
    return pathname === '/' && !activeSection ? 'page' : undefined
  }
  return pathname === link.href ? 'page' : undefined
}

export function SiteHeader() {
  const pathname = usePathname()
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [visibleSections, setVisibleSections] = useState<string[]>([])

  const isHome = pathname === '/'
  const activeSection = isHome
    ? sectionIds.find((id) => visibleSections.includes(id))
    : undefined

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    toggleRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    function updateScrolled() {
      setScrolled(window.scrollY > 0)
    }
    updateScrolled()
    window.addEventListener('scroll', updateScrolled, { passive: true })
    return () => window.removeEventListener('scroll', updateScrolled)
  }, [])

  useEffect(() => {
    if (!isHome) return
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        setVisibleSections(sectionIds.filter((id) => visible.has(id)))
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    for (const id of sectionIds) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [isHome])

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)')
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false)
    }
    desktopQuery.addEventListener('change', closeOnDesktop)
    return () => desktopQuery.removeEventListener('change', closeOnDesktop)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current
      ?.querySelector<HTMLElement>(focusableSelector)
      ?.focus({ preventScroll: true })

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeMenu()
        return
      }
      const panel = panelRef.current
      if (event.key !== 'Tab' || !panel) return

      const items = Array.from(panel.querySelectorAll<HTMLElement>(focusableSelector))
      const first = items[0]
      const last = items[items.length - 1]
      const focusInPanel = panel.contains(document.activeElement)

      if (event.shiftKey && (!focusInPanel || document.activeElement === first)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (!focusInPanel || document.activeElement === last)) {
        event.preventDefault()
        first.focus()
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) closeMenu()
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen, closeMenu])

  return (
    <header
      ref={headerRef}
      className={cn(
        'fixed inset-x-0 top-0 z-[60] border-b border-border bg-background transition-shadow',
        scrolled && 'shadow-sm',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Wordmark href="/" />

        <div className="flex items-center gap-3 lg:gap-6">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={getAriaCurrent(link, pathname, activeSection)}
                    className={desktopLinkClass}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <span className="hidden min-[360px]:inline-flex">
            <EnquireButton size="sm" href="/#enquire" />
          </span>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex size-12 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="size-6" />
            ) : (
              <Menu aria-hidden="true" className="size-6" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-b border-border bg-background shadow-lg motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 lg:hidden"
      >
        <nav aria-label="Mobile" className="px-4">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={getAriaCurrent(link, pathname, activeSection)}
                  onClick={closeMenu}
                  className={mobileLinkClass}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="px-4 pb-6 pt-4">
          <EnquireButton
            href="/#enquire"
            onClick={closeMenu}
            className="h-12 w-full text-base"
          />
        </div>
      </div>
    </header>
  )
}
