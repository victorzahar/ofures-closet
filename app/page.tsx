import { Hero } from '@/components/sections/hero'
import { NewArrivals } from '@/components/sections/new-arrivals'
import { SiteHeader } from '@/components/sections/site-header'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <NewArrivals />
      </main>
    </>
  )
}
