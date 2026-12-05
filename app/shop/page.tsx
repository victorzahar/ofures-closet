import type { Metadata } from 'next'

import { ShopCatalog } from '@/components/sections/shop-catalog'
import { SiteFooter } from '@/components/sections/site-footer'
import { parseShopFilters } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Shop',
  description:
    "Browse sample pieces from Ofure's Closet in Benin City by type, style and colour, then ask our team about your size.",
  alternates: { canonical: '/shop' },
  openGraph: {
    title: 'Shop',
    description:
      "Browse sample pieces from Ofure's Closet in Benin City by type, style and colour.",
    url: '/shop',
  },
}

type ShopPageProps = {
  searchParams: Promise<{
    type?: string | string[]
    style?: string | string[]
    colour?: string | string[]
    q?: string | string[]
    sort?: string | string[]
  }>
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams

  return (
    <>
      <main>
        <ShopCatalog initialFilters={parseShopFilters(params)} />
      </main>
      <SiteFooter />
    </>
  )
}
