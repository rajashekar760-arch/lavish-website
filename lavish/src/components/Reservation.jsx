import { useEffect, useMemo, useState } from 'react'
import { CalendarDays, Clock3, Users, User, Phone, Send, Check } from 'lucide-react'
import { restaurant } from '../data/restaurant'
import { WhatsAppIcon } from './Icons'

const todayIST = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date()) // YYYY-MM-DD

// The restaurant is open 24 hours, so every half-hour slot is offered.
const slots = Array.from({ length: 48 }, (_, i) => {
  const h = Math.floor(i / 2), m = i % 2 ? '30' : '00'
  const label = `${h % 12 === 0 ? 12 : h % 12}:${m} ${h < 12 ? 'AM' : 'PM'}`
  return { value: `${String(h).padStart(2, '0')}:${m}`, label }
})

const guestOptions = [1, 2, 3, 4, 5, 6, 8, 10, 12]

// Current time in Karimnagar (IST) as "HH:MM".
const nowIST = () =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false })
    .format(new Date()).replace(/^24/, '00')

const addDays = (ymd, n) => {
  const [y, m, d] = ymd.split('-').map(Number)
  const dt = new Date(Date.UTC(y, m - 1, d + n))
  return dt.toISOString().slice(0, 10)
}

// Default to the next full hour in IST; after 11 PM that rolls over to tomorrow.
const defaultSlot = () => {
  const h = Number(nowIST().slice(0, 2))
  const next = h + 1
  return next >= 24
    ? { date: addDays(todayIST(), 1), time: '00:00' }
    : { date: todayIST(), time: `${String(next).padStart(2, '0')}:00` }
}

export default function Reservation() {
  const [f, setF] = useState(() => ({ ...defaultSlot(), guests: 2, name: '', phone: '', occasion: '', privateRoom: false }))
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  // "Reserve for 9:00 PM" from the Any-hour dial
  useEffect(() => {
    const fn = (e) => setF((s) => ({ ...s, time: `${String(e.detail).padStart(2, '0')}:00` }))
    window.addEventListener('lavish:hour', fn)
    return () => window.removeEventListener('lavish:hour', fn)
  }, [])

  const timeLabel = useMemo(() => slots.find((s) => s.value === f.time)?.label, [f.time])
  const dateLabel = useMemo(() => {
    const [y, m, d] = f.date.split('-').map(Number)
    return new Date(y, m - 1, d).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })
  }, [f.date])

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!f.name.trim()) errs.name = 'Please tell us your name'
    if (!/^[+]?[\d\s-]{10,15}$/.test(f.phone.trim())) errs.phone = 'Enter a valid 10-digit mobile number'
    if (!f.date || f.date < todayIST()) errs.date = 'Choose today or a later date'
    else if (f.date === todayIST() && f.time <= nowIST()) errs.date = 'That time has passed today. Pick a later time or another date.'
    setErrors(errs)
    if (Object.keys(errs).length) return

    const lines = [
      'Hello The Lavish, I would like to request a table:',
      '',
      `Name: ${f.name.trim()}`,
      `Phone: ${f.phone.trim()}`,
      `Date: ${dateLabel}`,
      `Time: ${timeLabel}`,
      `Guests: ${f.guests}`,
      f.privateRoom ? 'Request: Private dining room' : null,
      f.occasion.trim() ? `Note: ${f.occasion.trim()}` : null,
      '',
      'Please confirm availability. Thank you!',
    ].filter((l) => l !== null)
    window.open(`https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener')
    setSent(true)
  }

  return (
    <section id="reserve" className="reserve section" aria-labelledby="reserve-title">
      <div className="container reserve__grid">
        <div className="reserve__intro">
          <p className="eyebrow" data-reveal>Reservations</p>
          <h2 id="reserve-title" className="display" data-reveal>Your table, <em>at any hour.</em></h2>
          <p className="lead" data-reveal>
            Choose a date and time — day or night — and send your request straight to our team on
            WhatsApp. We'll reply to confirm availability.
          </p>
          <div className="reserve__alt" data-reveal>
            <span>Prefer to talk?</span>
            <a href={restaurant.phoneHref} className="link-arrow"><Phone size={15} strokeWidth={1.5} /> Call {restaurant.phoneDisplay}</a>
          </div>
        </div>

        <form className="rform" onSubmit={submit} noValidate data-reveal>
          <div className="rform__row rform__row--3">
            <label className={`field ${errors.date ? 'has-error' : ''}`}>
              <span className="field__label"><CalendarDays size={14} strokeWidth={1.5} /> Date</span>
              <input type="date" min={todayIST()} value={f.date} onChange={set('date')} required aria-invalid={!!errors.date} />
              {errors.date && <em className="field__err">{errors.date}</em>}
            </label>
            <label className="field">
              <span className="field__label"><Clock3 size={14} strokeWidth={1.5} /> Time</span>
              <select value={f.time} onChange={set('time')}>
                {slots.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </label>
            <label className="field">
              <span className="field__label"><Users size={14} strokeWidth={1.5} /> Guests</span>
              <select value={f.guests} onChange={set('guests')}>
                {guestOptions.map((g) => <option key={g} value={g}>{g} {g === 1 ? 'guest' : 'guests'}{g === 12 ? '+' : ''}</option>)}
              </select>
            </label>
          </div>
          <div className="rform__row">
            <label className={`field ${errors.name ? 'has-error' : ''}`}>
              <span className="field__label"><User size={14} strokeWidth={1.5} /> Name</span>
              <input type="text" autoComplete="name" placeholder="Your full name" value={f.name} onChange={set('name')} aria-invalid={!!errors.name} />
              {errors.name && <em className="field__err">{errors.name}</em>}
            </label>
            <label className={`field ${errors.phone ? 'has-error' : ''}`}>
              <span className="field__label"><Phone size={14} strokeWidth={1.5} /> Mobile</span>
              <input type="tel" inputMode="tel" autoComplete="tel" placeholder="98xxx xxxxx" value={f.phone} onChange={set('phone')} aria-invalid={!!errors.phone} />
              {errors.phone && <em className="field__err">{errors.phone}</em>}
            </label>
          </div>
          <label className="field">
            <span className="field__label">Occasion or note <small>(optional)</small></span>
            <input type="text" placeholder="Birthday, anniversary, dietary needs…" value={f.occasion} onChange={set('occasion')} maxLength={160} />
          </label>
          <label className="check">
            <input type="checkbox" checked={f.privateRoom} onChange={set('privateRoom')} />
            <span className="check__box" aria-hidden="true"><Check size={12} strokeWidth={2.5} /></span>
            Request the private dining room
          </label>

          <div className="rform__summary" aria-live="polite">
            <span>{dateLabel}</span><i /> <span>{timeLabel}</span><i /> <span>{f.guests} {Number(f.guests) === 1 ? 'guest' : 'guests'}</span>
          </div>

          <button type="submit" className="btn btn--gold btn--block">
            <WhatsAppIcon size={18} /> Send request on WhatsApp <Send size={15} strokeWidth={1.6} />
          </button>
          <p className="rform__fine">
            {sent
              ? 'WhatsApp opened with your request. Your table is confirmed once our team replies.'
              : 'This sends a request, not a confirmed booking. Our team will reply to confirm.'}
          </p>
        </form>
      </div>
    </section>
  )
}
