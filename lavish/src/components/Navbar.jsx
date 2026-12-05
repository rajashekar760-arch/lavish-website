import { useEffect, useState } from 'react'
import { Menu as MenuIcon, X, Phone } from 'lucide-react'
import { restaurant } from '../data/restaurant'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1))
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('is-menu-open', open)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav__inner">
        <a href="#home" className="nav__brand" aria-label={`${restaurant.fullName} — home`} onClick={() => setOpen(false)}>
          <img className="nav__emblem" src="/lavish-emblem.webp" alt="" width="48" height="44" />
          <span className="nav__brandtext">
            <img className="nav__wordmark" src="/lavish-wordmark.webp" alt="The Lavish" width="140" height="25" />
            <span className="nav__city">Restaurant · Karimnagar</span>
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={active === l.href ? 'is-active' : ''} aria-current={active === l.href ? 'true' : undefined}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="nav__phone" href={restaurant.phoneHref} aria-label={`Call ${restaurant.phoneDisplay}`}>
            <Phone size={15} strokeWidth={1.6} /> <span>{restaurant.phoneDisplay}</span>
          </a>
          <a href="#reserve" className="btn btn--gold btn--sm">Reserve</a>
          <button
            className="nav__burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} strokeWidth={1.5} /> : <MenuIcon size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mnav" hidden={!open}>
        <nav aria-label="Mobile">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} style={{ '--i': i }} onClick={() => setOpen(false)}>
              <span className="mnav__num">0{i + 1}</span>{l.label}
            </a>
          ))}
        </nav>
        <div className="mnav__foot">
          <a href="#reserve" className="btn btn--gold" onClick={() => setOpen(false)}>Reserve a table</a>
          <a href={restaurant.phoneHref} className="mnav__call"><Phone size={16} strokeWidth={1.6} /> {restaurant.phoneDisplay}</a>
          <p>{restaurant.hours}</p>
        </div>
      </div>
    </header>
  )
}
