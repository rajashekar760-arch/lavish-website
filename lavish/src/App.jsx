import { useCallback, useState } from 'react'
import { useRevealAll } from './hooks'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import FireToTable from './components/FireToTable'
import About from './components/About'
import Highlights from './components/Highlights'
import MenuSection from './components/MenuSection'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import Reservation from './components/Reservation'
import Location from './components/Location'
import Footer, { FinalCta, FloatingWhatsApp } from './components/Footer'

export default function App() {
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])
  useRevealAll([])

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Preloader onDone={done} />
      <Cursor />
      <Navbar />
      <main id="main">
        <Hero ready={ready} />
        <Marquee />
        <FireToTable />
        <About />
        <Highlights />
        <MenuSection />
        <Gallery />
        <Reviews />
        <Reservation />
        <Location />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
