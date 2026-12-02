import type { Metadata } from 'next'

import { ShopCatalog } from '@/components/sections/shop-catalog'
import { SiteFooter } from '@/components/sections/site-footer'
import { parseShopFilter } from '@/lib/products'

export const metadata: Metadata = {
  title: "Shop | Ofure's Closet",
  description:
    "Browse sample pieces from Ofure's Closet by style and ask our team about your size.",
}

type ShopPageProps = {
  searchParams: Promise<{ style?: string | string[] }>
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { style } = await searchParams

  return (
    <>
      <main>
        <ShopCatalog
          initialFilter={parseShopFilter(typeof style === 'string' ? style : undefined)}
        />
      </main>
      <SiteFooter />
    </>
  )
}
