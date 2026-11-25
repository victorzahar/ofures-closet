import { Faq } from '@/components/sections/faq'
import { Hero } from '@/components/sections/hero'
import { HowOrderingWorks } from '@/components/sections/how-ordering-works'
import { NewArrivals } from '@/components/sections/new-arrivals'
import { SiteFooter } from '@/components/sections/site-footer'
import { SizeGuide } from '@/components/sections/size-guide'
import { SiteHeader } from '@/components/sections/site-header'
import { VisitTheShop } from '@/components/sections/visit-the-shop'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <NewArrivals />
        <SizeGuide />
        <HowOrderingWorks />
        <Faq />
        <VisitTheShop />
      </main>
      <SiteFooter />
    </>
  )
}
