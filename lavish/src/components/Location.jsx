import { useState } from 'react'
import { MapPin, Phone, Clock3, Navigation } from 'lucide-react'
import { restaurant } from '../data/restaurant'
import { WhatsAppIcon } from './Icons'

export default function Location() {
  const [loaded, setLoaded] = useState(false)
  return (
    <section id="contact" className="loc section" aria-labelledby="loc-title">
      <div className="container loc__grid">
        <div className="loc__info">
          <p className="eyebrow" data-reveal>Visit us</p>
          <h2 id="loc-title" className="display" data-reveal>Find us on <em>7 Hills Road.</em></h2>

          <dl className="loc__list">
            <div data-reveal>
              <dt><MapPin size={18} strokeWidth={1.3} /> Address</dt>
              <dd>{restaurant.address.line1}<br />{restaurant.address.line2}</dd>
            </div>
            <div data-reveal>
              <dt><Clock3 size={18} strokeWidth={1.3} /> Hours</dt>
              <dd>{restaurant.hours}</dd>
            </div>
            <div data-reveal>
              <dt><Phone size={18} strokeWidth={1.3} /> Phone</dt>
              <dd><a href={restaurant.phoneHref}>{restaurant.phoneDisplay}</a></dd>
            </div>
          </dl>

          <div className="loc__ctas" data-reveal>
            <a href={restaurant.maps.directions} target="_blank" rel="noopener noreferrer" className="btn btn--gold">
              <Navigation size={16} strokeWidth={1.6} /> Get directions
            </a>
            <a href={`https://wa.me/${restaurant.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              <WhatsAppIcon size={17} /> WhatsApp
            </a>
            <a href={restaurant.phoneHref} className="btn btn--ghost"><Phone size={16} strokeWidth={1.6} /> Call</a>
          </div>
        </div>

        <div className={`loc__map ${loaded ? 'is-loaded' : ''}`} data-reveal="mask">
          <iframe
            title="Map showing The Lavish Restaurant, Jyothinagar, Karimnagar"
            src={restaurant.maps.embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => setLoaded(true)}
            allowFullScreen
          />
          <div className="loc__mapskeleton" aria-hidden="true"><MapPin size={28} strokeWidth={1.2} /> Loading map…</div>
        </div>
      </div>
    </section>
  )
}
