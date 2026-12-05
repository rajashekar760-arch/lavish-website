import { Clock3, DoorClosed, Sparkles, Leaf } from 'lucide-react'
import { restaurant, photos } from '../data/restaurant'
import Img from './Img'
import AnyHour from './AnyHour'

const icons = { hours: Clock3, private: DoorClosed, happy: Sparkles, vegan: Leaf }

export default function About() {
  return (
    <section id="about" className="about section" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__text">
          <p className="eyebrow" data-reveal>Our story</p>
          <h2 id="about-title" className="display" data-reveal>
            A table in Karimnagar <em>that never closes.</em>
          </h2>
          {/* TODO: replace with the owners' own story (founding year, family, chef). */}
          <p className="lead" data-reveal>
            On 7 Hills Road in Jyothinagar, The Lavish keeps its doors open around the clock —
            for long family lunches, late business dinners and the hungry hours after midnight.
          </p>
          <p data-reveal>
            {restaurant.reviewCount} guests have rated us {restaurant.rating} on Google. We think the
            reason is simple: generous food, warm service, and a room that feels like an occasion
            whenever you walk in.
          </p>

          <ul className="amenities">
            {restaurant.amenities.map((a, i) => {
              const Icon = icons[a.key]
              return (
                <li key={a.key} data-reveal style={{ '--d': `${i * 80}ms` }}>
                  <Icon size={20} strokeWidth={1.3} aria-hidden="true" />
                  <div>
                    <strong>{a.label}</strong>
                    <span>{a.note}</span>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="about__media">
          <div className="about__img about__img--a" data-reveal="mask">
            <Img src={photos.interior1} alt="A warmly lit dining room" />
          </div>
          <div className="about__img about__img--b" data-reveal="mask" style={{ '--d': '150ms' }}>
            <Img src={photos.spread} alt="A thali of curries and breads" />
          </div>
          <div className="about__badge" data-reveal>
            <span className="about__badge-n">24</span>
            <span className="about__badge-t">hours<br />a day</span>
          </div>
        </div>
      </div>

      <AnyHour />
    </section>
  )
}
