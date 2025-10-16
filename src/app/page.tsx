import Header from '@/components/header'
import CTA from '@/components/home/cta'
import Hero from '@/components/home/hero'
import Partners from '@/components/home/partners'
import Testimonials from '@/components/home/testimonials'
export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Partners />
      <CTA />
      <Testimonials />
    </main>
  )
}


