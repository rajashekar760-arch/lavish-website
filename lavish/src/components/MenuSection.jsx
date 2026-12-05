import { useMemo, useState } from 'react'
import { Leaf, Drumstick, Search, X, MessageCircle } from 'lucide-react'
import { menuGroups, menuCount, restaurant } from '../data/restaurant'
import { VegMark } from './Icons'

const dietFilters = [
  { k: 'all', label: 'All' },
  { k: 'veg', label: 'Veg', Icon: Leaf },
  { k: 'nonveg', label: 'Non-veg', Icon: Drumstick },
]

const rupee = (n) => `₹${Number.isInteger(n) ? n : n.toFixed(2)}`

/**
 * The full printed-style menu: pick a course, filter veg / non-veg,
 * or search all 140 dishes. Data lives in src/data/menu.js.
 */
export default function MenuSection() {
  const [group, setGroup] = useState('starters')
  const [diet, setDiet] = useState('all')
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()

  const dietOk = (it) => diet === 'all' || (diet === 'veg' ? it.veg : !it.veg)

  // While searching, look across every course; otherwise show the chosen course.
  const sections = useMemo(() => {
    const source = q ? menuGroups : menuGroups.filter((g) => g.id === group)
    return source
      .flatMap((g) => g.sections)
      .map((s) => ({ ...s, items: s.items.filter((it) => dietOk(it) && (!q || it.name.toLowerCase().includes(q))) }))
      .filter((s) => s.items.length)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [group, diet, q])

  const shown = sections.reduce((n, s) => n + s.items.length, 0)
  const ask = `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent("Hello The Lavish, I'd like to know about today's menu.")}`

  return (
    <section id="menu" className="menu section" aria-labelledby="menu-title">
      <div className="container">
        <div className="menu__head">
          <p className="eyebrow" data-reveal>The menu</p>
          <h2 id="menu-title" className="display" data-reveal>Something for <em>every hour.</em></h2>
          <p className="menu__note" data-reveal>
            {menuCount} dishes, from soups and tandoor starters to biryani and malai desserts.
          </p>
        </div>

        <div className="menu__bar" data-reveal>
          <div className="chips" role="tablist" aria-label="Menu courses">
            {menuGroups.map((g) => {
              const count = g.sections.reduce((n, s) => n + s.items.length, 0)
              const on = !q && group === g.id
              return (
                <button key={g.id} role="tab" aria-selected={on} className={`chip ${on ? 'is-on' : ''}`}
                  onClick={() => { setGroup(g.id); setQuery('') }}>
                  {g.label}<sup>{count}</sup>
                </button>
              )
            })}
          </div>
          <div className="menu__tools">
            <label className="msearch">
              <Search size={15} strokeWidth={1.6} aria-hidden="true" />
              <span className="sr-only">Search dishes</span>
              <input id="menu-search" type="search" placeholder={`Search ${menuCount} dishes`} value={query}
                onChange={(e) => setQuery(e.target.value)} autoComplete="off" />
              {query && (
                <button type="button" className="msearch__clear" onClick={() => setQuery('')} aria-label="Clear search">
                  <X size={14} strokeWidth={1.8} />
                </button>
              )}
            </label>
            <div className="seg" role="group" aria-label="Dietary filter">
              {dietFilters.map(({ k, label, Icon }) => (
                <button key={k} className={`seg__btn ${diet === k ? 'is-on' : ''}`} aria-pressed={diet === k} onClick={() => setDiet(k)}>
                  {Icon && <Icon size={14} strokeWidth={1.6} aria-hidden="true" />} {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="menu__status" aria-live="polite">
          {q ? `${shown} ${shown === 1 ? 'dish' : 'dishes'} matching “${query.trim()}”` : `${shown} dishes`}
        </p>

        <div className="mlist" role="tabpanel">
          {sections.map((s) => (
            <div key={s.title} className={`mlist__sec ${s.items.length > 10 ? 'is-long' : ''}`}>
              <h3 className="mlist__title">{s.title} <span>{s.items.length}</span></h3>
              <ul>
                {s.items.map((it) => (
                  <li key={it.name} className="mrow">
                    <VegMark veg={it.veg} />
                    <span className="mrow__name">
                      {it.name}
                      {it.note && <small>{it.note}</small>}
                    </span>
                    <span className="mrow__dots" aria-hidden="true" />
                    <span className="mrow__price">{rupee(it.price)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {shown === 0 && (
            <p className="menu__empty">
              No dishes match that. Try another word, or <a href={ask} target="_blank" rel="noopener noreferrer">ask us on WhatsApp</a>.
            </p>
          )}
        </div>

        <div className="menu__foot">
          <p>Prices are taken from our Zomato listing and may change. Our team will confirm today's prices and specials.</p>
          <a href={ask} target="_blank" rel="noopener noreferrer" className="link-arrow">
            <MessageCircle size={15} strokeWidth={1.5} /> Ask about today's menu
          </a>
        </div>
      </div>
    </section>
  )
}
