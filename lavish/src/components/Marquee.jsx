import { restaurant } from '../data/restaurant'

export default function Marquee() {
  const items = [
    'Open 24 hours',
    `${restaurant.rating} on Google`,
    'Private dining room',
    'Happy-hour food',
    'Vegan options',
    'Jyothinagar · Karimnagar',
  ]
  const row = (hidden) => (
    <ul className="marquee__row" aria-hidden={hidden}>
      {items.map((t) => <li key={t}>{t}<span aria-hidden="true">✦</span></li>)}
    </ul>
  )
  return (
    <div className="marquee" role="note" aria-label={items.join(', ')}>
      <div className="marquee__track">{row(false)}{row(true)}{row(true)}</div>
    </div>
  )
}
