'use client'

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { Check, ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'

import { EnquireButton, enquireVariants } from '@/components/enquire-button'
import { trackEvent } from '@/lib/analytics'
import {
  buildShopSearch,
  countActiveShopFilters,
  getAskAboutProductHref,
  getShopProducts,
  parseShopFilters,
  productColours,
  productSorts,
  productStyles,
  productTypes,
  type ColourSlug,
  type ShopFilters,
  type ShopSort,
  type StyleSlug,
  type TypeSlug,
} from '@/lib/products'
import { cn } from '@/lib/utils'

const askAboutSomethingHref =
  'https://wa.me/2348144280571?text=Hello%20Ofure%27s%20Closet%2C%20I%20am%20looking%20for%20something%20I%20did%20not%20see%20in%20the%20shop.'

function toggleValue<T extends string>(values: T[], value: T): T[] {
  return values.includes(value)
    ? values.filter((item) => item !== value)
    : [...values, value]
}

function getResultLabel(count: number) {
  return `${count} ${count === 1 ? 'piece' : 'pieces'}`
}

type FilterControlsProps = {
  filters: ShopFilters
  onToggleType: (value: TypeSlug) => void
  onToggleStyle: (value: StyleSlug) => void
  onToggleColour: (value: ColourSlug) => void
}

function FilterGroup({
  title,
  wrap = false,
  children,
}: {
  title: string
  wrap?: boolean
  children: React.ReactNode
}) {
  return (
    <fieldset className="border-t border-border pt-5 first:border-t-0 first:pt-0 lg:pt-4">
      <legend className="text-sm font-semibold text-foreground">{title}</legend>
      <div
        className={cn(
          'mt-3 lg:mt-2.5',
          wrap ? 'flex flex-wrap gap-2' : 'flex flex-col gap-0.5',
        )}
      >
        {children}
      </div>
    </fieldset>
  )
}

function CheckboxOption({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg text-sm text-foreground transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring hover:text-foreground/70 lg:min-h-10">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span className="flex size-5 shrink-0 items-center justify-center rounded-[6px] border border-foreground/40 bg-background transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:[&>svg]:opacity-100">
        <Check
          aria-hidden="true"
          strokeWidth={3}
          className="size-3.5 text-primary-foreground opacity-0"
        />
      </span>
      <span>{label}</span>
    </label>
  )
}

function ColourOption({
  label,
  swatch,
  checked,
  onChange,
}: {
  label: string
  swatch: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border px-3 text-sm text-foreground transition-colors has-[:checked]:border-foreground has-[:checked]:bg-muted has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring hover:border-foreground/40 lg:min-h-10">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className="size-4 shrink-0 rounded-full border border-black/15"
        style={{ background: swatch }}
      />
      <span>{label}</span>
    </label>
  )
}

function FilterControls({
  filters,
  onToggleType,
  onToggleStyle,
  onToggleColour,
}: FilterControlsProps) {
  return (
    <div className="flex flex-col gap-6 lg:gap-5">
      <FilterGroup title="Type">
        {productTypes.map((option) => (
          <CheckboxOption
            key={option.slug}
            label={option.label}
            checked={filters.types.includes(option.slug)}
            onChange={() => onToggleType(option.slug)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Style">
        {productStyles.map((option) => (
          <CheckboxOption
            key={option.slug}
            label={option.label}
            checked={filters.styles.includes(option.slug)}
            onChange={() => onToggleStyle(option.slug)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Colour" wrap>
        {productColours.map((option) => (
          <ColourOption
            key={option.slug}
            label={option.label}
            swatch={option.swatch}
            checked={filters.colours.includes(option.slug)}
            onChange={() => onToggleColour(option.slug)}
          />
        ))}
      </FilterGroup>
    </div>
  )
}

function ClearAllButton({
  onClick,
  disabled,
  className,
}: {
  onClick: () => void
  disabled: boolean
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex h-9 shrink-0 items-center justify-center rounded-full border border-foreground bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-background',
        className,
      )}
    >
      Clear all
    </button>
  )
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="mt-6 rounded-3xl border border-border px-6 py-16 text-center">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">
        No pieces match these filters
      </h2>
      <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
        Try removing a filter or searching for something else.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onClear}
          className={enquireVariants({ variant: 'solid' })}
        >
          Clear filters
        </button>
        <EnquireButton
          href={askAboutSomethingHref}
          target="_blank"
          rel="noopener noreferrer"
          variant="outline"
        >
          Ask about something else
          <span className="sr-only">
            {' '}
            (opens WhatsApp in a new tab)
          </span>
        </EnquireButton>
      </div>
    </div>
  )
}

export function ShopCatalog({
  initialFilters,
}: {
  initialFilters: ShopFilters
}) {
  const [filters, setFilters] = useState<ShopFilters>(initialFilters)
  const [sheetOpen, setSheetOpen] = useState(false)

  const results = useMemo(() => getShopProducts(filters), [filters])
  const activeCount = countActiveShopFilters(filters)
  const hasActiveFilters =
    activeCount > 0 || filters.query.trim() !== '' || filters.sort !== 'featured'

  function commit(next: ShopFilters, mode: 'push' | 'replace' = 'push') {
    setFilters(next)
    const search = buildShopSearch(next)
    const url = search ? `/shop?${search}` : '/shop'
    if (mode === 'push') window.history.pushState(null, '', url)
    else window.history.replaceState(null, '', url)
  }

  function toggleType(value: TypeSlug) {
    trackEvent('shop_filter_change', {
      filter: 'type',
      value,
      selected: !filters.types.includes(value),
    })
    commit({ ...filters, types: toggleValue(filters.types, value) })
  }

  function toggleStyle(value: StyleSlug) {
    trackEvent('shop_filter_change', {
      filter: 'style',
      value,
      selected: !filters.styles.includes(value),
    })
    commit({ ...filters, styles: toggleValue(filters.styles, value) })
  }

  function toggleColour(value: ColourSlug) {
    trackEvent('shop_filter_change', {
      filter: 'colour',
      value,
      selected: !filters.colours.includes(value),
    })
    commit({ ...filters, colours: toggleValue(filters.colours, value) })
  }

  function changeQuery(value: string) {
    commit({ ...filters, query: value }, 'replace')
  }

  function trackSearch() {
    const query = filters.query.trim()
    if (query) trackEvent('shop_search', { query })
  }

  function changeSort(value: ShopSort) {
    trackEvent('shop_sort', { sort: value })
    commit({ ...filters, sort: value })
  }

  function clearAll() {
    trackEvent('shop_filters_clear')
    commit({ types: [], styles: [], colours: [], query: '', sort: 'featured' })
  }

  useEffect(() => {
    function handlePopState() {
      const params = Object.fromEntries(
        new URLSearchParams(window.location.search),
      )
      setFilters(parseShopFilters(params))
      setSheetOpen(false)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')

    function handleDesktopChange(event: MediaQueryListEvent) {
      if (event.matches) setSheetOpen(false)
    }

    desktop.addEventListener('change', handleDesktopChange)
    return () => desktop.removeEventListener('change', handleDesktopChange)
  }, [])

  const activeChips = [
    ...productTypes
      .filter((option) => filters.types.includes(option.slug))
      .map((option) => ({
        key: `type-${option.slug}`,
        label: option.label,
        swatch: undefined,
        onRemove: () => toggleType(option.slug),
      })),
    ...productStyles
      .filter((option) => filters.styles.includes(option.slug))
      .map((option) => ({
        key: `style-${option.slug}`,
        label: option.label,
        swatch: undefined,
        onRemove: () => toggleStyle(option.slug),
      })),
    ...productColours
      .filter((option) => filters.colours.includes(option.slug))
      .map((option) => ({
        key: `colour-${option.slug}`,
        label: option.label,
        swatch: option.swatch,
        onRemove: () => toggleColour(option.slug),
      })),
  ]

  return (
    <section
      aria-labelledby="shop-heading"
      className="mx-auto w-full max-w-6xl px-3 pb-16 pt-10 sm:px-5 sm:pt-14"
    >
      <h1
        id="shop-heading"
        data-aos="fade-up"
        className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl"
      >
        Shop
      </h1>
      <p
        data-aos="fade-up"
        data-aos-delay="60"
        className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground"
      >
        Sample pieces shown as AI-generated illustrations. Tap Ask about this
        piece and our team will check what we have and your size.
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
        <aside aria-label="Product filters" className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100svh-7rem)] overflow-y-auto overscroll-contain rounded-3xl border border-border p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-foreground">
                Filters
              </h2>
              <ClearAllButton
                onClick={clearAll}
                disabled={!hasActiveFilters}
              />
            </div>
            <div className="mt-6">
              <FilterControls
                filters={filters}
                onToggleType={toggleType}
                onToggleStyle={toggleStyle}
                onToggleColour={toggleColour}
              />
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div className="relative col-span-2 min-w-0 sm:col-span-1">
              <label htmlFor="shop-search" className="sr-only">
                Search pieces
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <input
                id="shop-search"
                type="search"
                value={filters.query}
                onChange={(event) => changeQuery(event.target.value)}
                onBlur={trackSearch}
                placeholder="Search pieces"
                autoComplete="off"
                className="h-12 w-full rounded-full border border-foreground bg-background pl-11 pr-4 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              />
            </div>

            <DialogPrimitive.Root
              open={sheetOpen}
              onOpenChange={setSheetOpen}
            >
              <DialogPrimitive.Trigger
                aria-label={
                  activeCount > 0
                    ? `Filters, ${activeCount} selected`
                    : 'Filters'
                }
                className={cn(
                  enquireVariants({ variant: 'outline' }),
                  'w-full gap-2 sm:w-auto lg:hidden',
                )}
              >
                <SlidersHorizontal aria-hidden="true" className="size-4" />
                Filters
                {activeCount > 0 && (
                  <span
                    aria-hidden="true"
                    className="inline-flex size-5 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground"
                  >
                    {activeCount}
                  </span>
                )}
              </DialogPrimitive.Trigger>

              <DialogPrimitive.Portal>
                <DialogPrimitive.Backdrop className="fixed inset-0 z-40 bg-black/40 motion-safe:transition-opacity motion-safe:duration-200 motion-safe:data-[ending-style]:opacity-0 motion-safe:data-[starting-style]:opacity-0" />
                <DialogPrimitive.Popup className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[85dvh] w-full max-w-xl flex-col rounded-t-3xl bg-background px-5 pb-5 pt-5 shadow-[0_-8px_40px_rgba(0,0,0,0.18)] outline-none motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:data-[ending-style]:translate-y-full motion-safe:data-[starting-style]:translate-y-full">
                  <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                    <div>
                      <DialogPrimitive.Title className="text-lg font-semibold text-foreground">
                        Filters
                      </DialogPrimitive.Title>
                      <DialogPrimitive.Description className="mt-1 text-sm text-muted-foreground">
                        Choose as many as you like. Results update as you
                        select.
                      </DialogPrimitive.Description>
                    </div>
                    <DialogPrimitive.Close
                      aria-label="Close filters"
                      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <X aria-hidden="true" className="size-5" />
                    </DialogPrimitive.Close>
                  </div>

                  <div className="mt-5 min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
                    <FilterControls
                      filters={filters}
                      onToggleType={toggleType}
                      onToggleStyle={toggleStyle}
                      onToggleColour={toggleColour}
                    />
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                    <ClearAllButton
                      onClick={clearAll}
                      disabled={!hasActiveFilters}
                      className="h-12 px-5"
                    />
                    <p className="sr-only" aria-live="polite" aria-atomic="true">
                      {getResultLabel(results.length)}
                    </p>
                    <DialogPrimitive.Close
                      className={cn(
                        enquireVariants({ variant: 'solid' }),
                        'flex-1',
                      )}
                    >
                      Show {getResultLabel(results.length)}
                    </DialogPrimitive.Close>
                  </div>
                </DialogPrimitive.Popup>
              </DialogPrimitive.Portal>
            </DialogPrimitive.Root>

            <div className="relative col-span-1 sm:col-span-2 sm:justify-self-end lg:col-span-1 lg:justify-self-auto">
              <label htmlFor="shop-sort" className="sr-only">
                Sort pieces
              </label>
              <select
                id="shop-sort"
                value={filters.sort}
                onChange={(event) =>
                  changeSort(event.target.value as ShopSort)
                }
                className="h-12 w-full appearance-none rounded-full border border-foreground bg-background pl-4 pr-10 text-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-auto"
              >
                {productSorts.map((option) => (
                  <option key={option.slug} value={option.slug}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-foreground"
              />
            </div>
          </div>

          <div className="mt-4">
            <p
              aria-live="polite"
              aria-atomic="true"
              className="text-sm text-muted-foreground"
            >
              {getResultLabel(results.length)}
            </p>
          </div>

          {activeChips.length > 0 && (
            <ul
              aria-label="Selected filters"
              className="mt-4 flex flex-wrap items-center gap-2"
            >
              {activeChips.map((chip) => (
                <li key={chip.key}>
                  <button
                    type="button"
                    onClick={chip.onRemove}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-foreground bg-background px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {chip.swatch && (
                      <span
                        aria-hidden="true"
                        className="size-3 shrink-0 rounded-full border border-black/15"
                        style={{ background: chip.swatch }}
                      />
                    )}
                    {chip.label}
                    <X aria-hidden="true" className="size-3.5" />
                    <span className="sr-only">Remove filter</span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {results.length > 0 ? (
            <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-6">
              {results.map((product, index) => (
                <li
                  key={product.id}
                  data-aos="fade-up"
                  data-aos-delay={Math.min(index, 3) * 60}
                  className="flex flex-col"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-neutral-100">
                    <Image
                      src={product.image}
                      alt={`AI-generated illustration of ${product.name}`}
                      fill
                      loading="lazy"
                      sizes="(min-width: 768px) 33vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-1">
                    <h2 className="mt-3 text-lg font-medium leading-snug text-foreground">
                      {product.name}
                    </h2>
                    <p className="mt-1 line-clamp-3 text-base leading-relaxed text-muted-foreground">
                      {product.description}
                    </p>
                    <div className="mt-auto pt-4">
                      <EnquireButton
                        href={getAskAboutProductHref(product.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('product_enquire', { product: product.id })
                        }
                        className="h-auto min-h-12 w-full whitespace-normal px-4 py-2 text-center text-sm leading-snug"
                      >
                        Ask about this piece
                        <span className="sr-only">
                          , {product.name} (opens WhatsApp in a new tab)
                        </span>
                      </EnquireButton>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState onClear={clearAll} />
          )}
        </div>
      </div>
    </section>
  )
}
