import { useScrollReveal } from '@/lib/use-scroll-reveal'
import { Header } from '@/components/site/Header'
import { Hero } from '@/components/site/Hero'
import { Intro, Marquee } from '@/components/site/Intro'
import { Services } from '@/components/site/Services'
import { Bridal } from '@/components/site/Bridal'
import { Work } from '@/components/site/Work'
import { Visit } from '@/components/site/Visit'
import { Footer } from '@/components/site/Footer'
import { QuickBar } from '@/components/site/QuickBar'
import { useLenis } from '@/lib/use-lenis'

export default function App() {
  useScrollReveal()
  useLenis()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Intro />
        <Services />
        <Bridal />
        <Work />
        <Visit />
      </main>
      <Footer />
      <QuickBar />
    </>
  )
}
