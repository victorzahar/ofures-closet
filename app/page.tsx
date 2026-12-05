import { Enquire } from '@/components/sections/enquire'
import { Faq } from '@/components/sections/faq'
import { Hero } from '@/components/sections/hero'
import { HowOrderingWorks } from '@/components/sections/how-ordering-works'
import { NewArrivals } from '@/components/sections/new-arrivals'
import { ShopByStyle } from '@/components/sections/shop-by-style'
import { SiteFooter } from '@/components/sections/site-footer'
import { SizeGuide } from '@/components/sections/size-guide'
import { StoryScene } from '@/components/sections/story-scene'
import { StyleQuiz } from '@/components/sections/style-quiz'
import { Testimonials } from '@/components/sections/testimonials'
import { VisitTheShop } from '@/components/sections/visit-the-shop'

export default function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <StoryScene />
        <ShopByStyle />
        <StyleQuiz />
        <NewArrivals />
        <Testimonials />
        <SizeGuide />
        <HowOrderingWorks />
        <Faq />
        <Enquire />
        <VisitTheShop />
      </main>
      <SiteFooter />
    </>
  )
}
