import Hero from '@/components/sections/Hero'
import Promo from '@/components/sections/Promo'
import Services from '@/components/sections/Services'
import WhyUs from '@/components/sections/WhyUs'
import Team from '@/components/sections/Team'
import Gallery from '@/components/sections/Gallery'
import Venue from '@/components/sections/Venue'
import HowItWorks from '@/components/sections/HowItWorks'
import Testimonials from '@/components/sections/Testimonials'
import LocationHours from '@/components/sections/LocationHours'
import Faq from '@/components/sections/Faq'
import FinalCta from '@/components/sections/FinalCta'

// Re-render hourly so the promo band hides itself once it expires.
export const revalidate = 3600

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Promo />
      <Services />
      <WhyUs />
      <Team />
      <Gallery />
      <Venue />
      <HowItWorks />
      <Testimonials />
      <LocationHours />
      <Faq />
      <FinalCta />
    </main>
  )
}
