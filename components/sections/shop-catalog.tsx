'use client'

import Image from 'next/image'
import { useState } from 'react'

import { EnquireButton } from '@/components/enquire-button'
import {
  getAskAboutProductHref,
  productStyles,
  products,
  type ShopFilter,
} from '@/lib/products'
import { cn } from '@/lib/utils'

const filters: { value: ShopFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  ...productStyles.map((style) => ({ value: style.slug, label: style.label })),
]

export function ShopCatalog({ initialFilter }: { initialFilter: ShopFilter }) {
  const [activeFilter, setActiveFilter] = useState<ShopFilter>(initialFilter)

  const visibleProducts =
    activeFilter === 'all'
      ? products
      : products.filter((product) => product.style === activeFilter)

  function selectFilter(filter: ShopFilter) {
    setActiveFilter(filter)
    const url = filter === 'all' ? '/shop' : `/shop?style=${filter}`
    window.history.replaceState(null, '', url)
  }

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
        data-aos-delay="100"
        className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground"
      >
        Sample pieces shown as AI-generated illustrations. Tap Ask about this
        piece and our team will check what we have and your size.
      </p>

      <div
        role="group"
        aria-label="Filter by style"
        className="mt-8 flex flex-wrap gap-2"
      >
        {filters.map((filter) => {
          const pressed = activeFilter === filter.value
          return (
            <button
              key={filter.value}
              type="button"
              aria-pressed={pressed}
              onClick={() => selectFilter(filter.value)}
              className={cn(
                'inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                pressed
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-foreground bg-background text-foreground hover:bg-muted',
              )}
            >
              {filter.label}
            </button>
          )
        })}
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-6">
        {visibleProducts.map((product, index) => (
          <li
            key={product.id}
            data-aos="fade-up"
            data-aos-delay={Math.min(index, 3) * 100}
            className="flex flex-col"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-neutral-100">
              <Image
                src={product.image}
                alt={`AI-generated illustration of ${product.name}`}
                fill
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
    </section>
  )
}
