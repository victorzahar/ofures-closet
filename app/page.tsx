import { Faq } from '@/components/sections/faq'
import { Hero } from '@/components/sections/hero'
import { NewArrivals } from '@/components/sections/new-arrivals'
import { SizeGuide } from '@/components/sections/size-guide'
import { SiteHeader } from '@/components/sections/site-header'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <NewArrivals />
        <SizeGuide />
        <Faq />
      </main>
    </>
  )
}
