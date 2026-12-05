import { ArrowUpRight } from 'lucide-react'
import { highlights } from '../data/restaurant'
import Img from './Img'
import { VegMark } from './Icons'

/** Large editorial dish cards. No "signature" badge until the restaurant confirms its signatures. */
export default function Highlights() {
  const dishes = highlights

  const tilt = (e) => {
    if (!window.matchMedia('(hover: hover)').matches) return
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${-y * 6}deg`)
    el.style.setProperty('--ry', `${x * 8}deg`)
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`)
    el.style.setProperty('--my', `${(y + 0.5) * 100}%`)
  }
  const reset = (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg') }

  return (
    <section className="hl section" aria-labelledby="hl-title">
      <div className="container">
        <div className="section__head">
          <div>
            <p className="eyebrow" data-reveal>From our kitchen</p>
            <h2 id="hl-title" className="display" data-reveal>Plates worth <em>staying up for.</em></h2>
          </div>
          <a href="#menu" className="link-arrow" data-reveal>See the full menu <ArrowUpRight size={16} strokeWidth={1.5} /></a>
        </div>

        <div className="hl__grid">
          {dishes.map((d, i) => (
            <a
              key={d.name}
              href="#menu"
              className={`hl__card ${i === 0 ? 'hl__card--big' : ''}`}
              data-reveal
              data-cursor="view"
              style={{ '--d': `${i * 90}ms` }}
              onPointerMove={tilt}
              onPointerLeave={reset}
            >
              <span className="hl__inner">
                <Img src={d.image} alt={d.name} />
                <span className="hl__shine" aria-hidden="true" />
                <span className="hl__meta">
                  <span className="hl__idx">0{i + 1}</span>
                  <span className="hl__name">{d.name}</span>
                  <span className="hl__desc">{d.desc}</span>
                  <span className="hl__foot"><VegMark veg={d.veg} /> {d.veg ? 'Veg' : 'Non-veg'} <span className="hl__price">₹{d.price}</span></span>
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
