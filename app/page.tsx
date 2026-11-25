import { Hero } from '@/components/sections/hero'
import { SiteHeader } from '@/components/sections/site-header'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
      </main>
    </>
  )
}
