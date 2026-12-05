import { useEffect, useState } from 'react'
import { ArrowUpRight, Quote } from 'lucide-react'
import { restaurant, reviews } from '../data/restaurant'
import { Stars } from './Icons'

/** Count up the rating once it is visible. */
function useCountUp(target, decimals = 0) {
  const [v, setV] = useState(0)
  const [el, setEl] = useState(null)
  useEffect(() => {
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now(), dur = 1600
      const tick = (t) => {
        const k = Math.min(1, (t - start) / dur)
        setV(target * (1 - Math.pow(1 - k, 3)))
        if (k < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [el, target])
  return [setEl, v.toFixed(decimals)]
}

export default function Reviews() {
  const [r1, rating] = useCountUp(restaurant.rating, 1)
  const [r2, count] = useCountUp(restaurant.reviewCount)
  const [i, setI] = useState(0)

  useEffect(() => {
    if (reviews.length < 2) return
    const id = setInterval(() => setI((x) => (x + 1) % reviews.length), 6500)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="reviews section" aria-labelledby="reviews-title">
      <div className="container reviews__grid">
        <div className="reviews__score" data-reveal>
          <p className="eyebrow">What guests say</p>
          <h2 id="reviews-title" className="sr-only">Guest reviews</h2>
          <div className="reviews__num" ref={r1}>{rating}</div>
          <Stars value={restaurant.rating} size={22} />
          <p className="reviews__count"><span ref={r2}>{count}</span> reviews on Google</p>
        </div>

        <div className="reviews__body">
          {reviews.length > 0 ? (
            <figure className="reviews__quote" key={i} data-reveal>
              <Quote size={34} strokeWidth={1} aria-hidden="true" />
              <blockquote>{reviews[i].text}</blockquote>
              <figcaption>
                <Stars value={reviews[i].rating} size={13} /> {reviews[i].author}
                {reviews[i].when && <span> · {reviews[i].when}</span>}
              </figcaption>
            </figure>
          ) : (
            <div className="reviews__invite" data-reveal>
              <p className="display display--sm">
                Rated <em>{restaurant.rating} out of 5</em> by {restaurant.reviewCount} guests on Google.
              </p>
              <p className="reviews__small">Read every review, in our guests' own words, on our Google listing.</p>
            </div>
          )}
          <div className="reviews__ctas" data-reveal>
            <a href={restaurant.maps.listing} target="_blank" rel="noopener noreferrer" className="btn btn--gold">
              Read reviews on Google <ArrowUpRight size={16} strokeWidth={1.5} />
            </a>
            <a href={restaurant.maps.listing} target="_blank" rel="noopener noreferrer" className="link-arrow">
              Dined with us? Leave a review
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
