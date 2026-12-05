import { useEffect, useRef } from 'react'
import { ArrowDown, MapPin } from 'lucide-react'
import { restaurant, photos, srcSetFor } from '../data/restaurant'
import { useIstClock } from '../hooks'
import { Stars } from './Icons'
import Embers from './Embers'

const Split = ({ text, delay = 0 }) => (
  <span className="split" aria-hidden="true">
    {[...text].map((c, i) => (
      <span key={i} className="split__c" style={{ '--d': `${delay + i * 45}ms` }}>{c === ' ' ? ' ' : c}</span>
    ))}
  </span>
)

export default function Hero({ ready }) {
  const { label } = useIstClock()
  const bg = useRef(null)

  // reveal a hero photo that was already cached before React attached onLoad
  useEffect(() => {
    const im = bg.current?.querySelector('img')
    if (im?.complete && im.naturalWidth) im.classList.add('is-loaded')
  }, [])

  // gentle parallax on scroll
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const y = Math.min(window.scrollY, window.innerHeight)
        if (bg.current) bg.current.style.transform = `translate3d(0, ${y * 0.25}px, 0)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="home" className={`hero ${ready ? 'is-ready' : ''}`} aria-label="Welcome">
      <div className="hero__bg" ref={bg}>
        <div className="hero__ph" style={{ backgroundImage: `url(${photos.hero.replace(/w=\d+/, 'w=48').replace(/q=\d+/, 'q=40')})` }} />
        <img
          src={photos.hero}
          srcSet={srcSetFor(photos.hero, [800, 1200, 1600, 2000])}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          decoding="async"
          onLoad={(e) => e.currentTarget.classList.add('is-loaded')}
        />
      </div>
      <div className="hero__veil" />
      <Embers density={0.9} />

      <div className="hero__content container">
        <p className="hero__open">
          <span className="pulse" aria-hidden="true" />
          Open now · <time>{label}</time> in Karimnagar
        </p>

        <h1 className="hero__title">
          <span className="sr-only">{restaurant.fullName}</span>
          <span className="hero__the"><Split text="The" delay={150} /></span>
          <span className="hero__name"><Split text="Lavish" delay={320} /></span>
        </h1>

        <p className="hero__tag">
          {restaurant.tagline}
          <span> Fire, spice and slow-cooked craft — served day and night.</span>
        </p>

        <div className="hero__ctas">
          <a href="#menu" className="btn btn--gold">Explore our menu</a>
          <a href="#reserve" className="btn btn--ghost">Reserve a table</a>
        </div>
      </div>

      <div className="hero__bar container">
        <a href={restaurant.maps.listing} target="_blank" rel="noopener noreferrer" className="hero__rating">
          <Stars value={restaurant.rating} size={14} />
          <span><strong>{restaurant.rating}</strong> on Google · {restaurant.reviewCount} reviews</span>
        </a>
        <a href="#about" className="hero__scroll" aria-label="Scroll to discover">
          <span className="hero__scroll-line" />
          <span>Scroll</span>
          <ArrowDown size={14} strokeWidth={1.5} />
        </a>
        <a href={restaurant.maps.directions} target="_blank" rel="noopener noreferrer" className="hero__addr">
          <MapPin size={14} strokeWidth={1.6} /> Jyothinagar, Karimnagar
        </a>
      </div>
    </section>
  )
}
