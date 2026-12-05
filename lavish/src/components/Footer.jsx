import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { restaurant, photos } from '../data/restaurant'
import { WhatsAppIcon } from './Icons'
import Img from './Img'

export function FinalCta() {
  return (
    <section className="fcta" aria-labelledby="fcta-title">
      <div className="fcta__bg"><Img src={photos.cta} alt="" /></div>
      <div className="fcta__veil" />
      <div className="container fcta__inner">
        <p className="eyebrow" data-reveal>Tonight, tomorrow, at 3 a.m.</p>
        <h2 id="fcta-title" className="fcta__title" data-reveal>
          The lid is <em>waiting</em> to be lifted.
        </h2>
        <div className="fcta__ctas" data-reveal>
          <a href="#reserve" className="btn btn--gold">Reserve a table</a>
          <a href={restaurant.maps.directions} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">Get directions</a>
        </div>
      </div>
    </section>
  )
}

const YEAR = new Date().getFullYear()
const socialLabels = { instagram: 'Instagram', facebook: 'Facebook', youtube: 'YouTube' }

export default function Footer() {
  const socials = Object.entries(restaurant.social).filter(([, url]) => url)
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <img className="footer__logo" src="/lavish-logo.webp" alt="The Lavish Restaurant" width="220" height="181" loading="lazy" />
            <p className="footer__tag">{restaurant.tagline}</p>
          </div>
          <nav className="footer__col" aria-label="Footer">
            <h3>Explore</h3>
            <a href="#about">About</a>
            <a href="#menu">Menu</a>
            <a href="#gallery">Gallery</a>
            <a href="#reserve">Reservations</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="footer__col">
            <h3>Visit</h3>
            <p>{restaurant.address.line1}<br />{restaurant.address.line2}</p>
            <p>{restaurant.hours}</p>
          </div>
          <div className="footer__col">
            <h3>Contact</h3>
            <a href={restaurant.phoneHref}>{restaurant.phoneDisplay}</a>
            <a href={`https://wa.me/${restaurant.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={restaurant.maps.listing} target="_blank" rel="noopener noreferrer">Google reviews</a>
            {socials.map(([k, url]) => (
              <a key={k} href={url} target="_blank" rel="noopener noreferrer">{socialLabels[k]}</a>
            ))}
          </div>
        </div>
        <div className="footer__word" aria-hidden="true">Lavish</div>
        <div className="footer__bottom">
          <p>© {YEAR} {restaurant.fullName}, {restaurant.city}. All rights reserved.</p>
          <a href="#home" className="footer__top-btn">Back to top <ArrowUp size={14} strokeWidth={1.5} /></a>
        </div>
      </div>
    </footer>
  )
}

export function FloatingWhatsApp() {
  const text = encodeURIComponent('Hello The Lavish! ')
  // Step aside while the reservation form or footer is on screen, so it never covers their buttons.
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    const targets = [document.querySelector('.rform'), document.querySelector('.footer__bottom')].filter(Boolean)
    if (!targets.length) return
    const seen = new Set()
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)))
      setHidden(seen.size > 0)
    }, { threshold: 0.05 })
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])
  return (
    <a
      className={`fab ${hidden ? 'is-hidden' : ''}`}
      tabIndex={hidden ? -1 : undefined}
      href={`https://wa.me/${restaurant.whatsapp}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with The Lavish on WhatsApp"
    >
      <WhatsAppIcon size={26} />
      <span className="fab__label">Chat with us</span>
    </a>
  )
}
