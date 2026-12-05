import { useCallback, useRef, useState } from 'react'
import { useIstClock } from '../hooks'

/** The mood of the room through a 24-hour day. Copy stays atmospheric — no invented facts. */
const moods = [
  { from: 0, to: 4, name: 'After midnight', line: 'When every other kitchen in town has gone dark, ours is still warm.', tint: ['#0b0d1a', '#1a1630'] },
  { from: 5, to: 10, name: 'Morning', line: 'A quiet table, soft light, and the city slowly waking up outside.', tint: ['#2a1d14', '#6b4a2b'] },
  { from: 11, to: 15, name: 'Lunch', line: 'The room fills, plates arrive, and family tables grow longer.', tint: ['#2b1a0d', '#8a5a22'] },
  { from: 16, to: 19, name: 'Evening', line: 'Golden light and long conversations. Ask our team about the happy-hour plates.', tint: ['#2a120c', '#9a4422'] },
  { from: 20, to: 23, name: 'Dinner', line: 'Celebrations, candlelight, and the private dining room for the occasions that matter.', tint: ['#160c0a', '#4b1d17'] },
]
const moodFor = (h) => moods.find((m) => h >= m.from && h <= m.to)
const fmt = (h) => `${h % 12 === 0 ? 12 : h % 12}:00 ${h < 12 ? 'AM' : 'PM'}`

/**
 * "Any hour" dial — drag (or use arrow keys) around a 24-hour clock face
 * to see what an evening, a lunch or a 3 a.m. visit feels like.
 */
export default function AnyHour() {
  const { hour24 } = useIstClock()
  const [hour, setHour] = useState(hour24)
  const svg = useRef(null)
  const dragging = useRef(false)
  const mood = moodFor(hour)

  const fromPointer = useCallback((e) => {
    const r = svg.current.getBoundingClientRect()
    const x = e.clientX - (r.left + r.width / 2)
    const y = e.clientY - (r.top + r.height / 2)
    let a = Math.atan2(x, -y) // 0 at top, clockwise
    if (a < 0) a += Math.PI * 2
    setHour(Math.round((a / (Math.PI * 2)) * 24) % 24)
  }, [])

  const onKey = (e) => {
    const map = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 3, PageDown: -3 }
    if (e.key in map) { e.preventDefault(); setHour((h) => (h + map[e.key] + 24) % 24) }
    if (e.key === 'Home') { e.preventDefault(); setHour(0) }
    if (e.key === 'End') { e.preventDefault(); setHour(23) }
  }

  const angle = (hour / 24) * 360
  const R = 130
  const kx = 160 + R * Math.sin((angle * Math.PI) / 180)
  const ky = 160 - R * Math.cos((angle * Math.PI) / 180)
  const arc = (hour / 24) * 2 * Math.PI * R

  return (
    <div className="anyhour" style={{ '--t1': mood.tint[0], '--t2': mood.tint[1] }}>
      <div className="container anyhour__grid">
        <div className="anyhour__copy">
          <p className="eyebrow" data-reveal>Any hour</p>
          <h3 className="display display--sm" data-reveal>Choose your hour.<br /><em>We'll be here.</em></h3>
          <div className="anyhour__mood" aria-live="polite">
            <span className="anyhour__time">{fmt(hour)}</span>
            <strong key={mood.name} className="anyhour__name">{mood.name}</strong>
            <p key={mood.line} className="anyhour__line">{mood.line}</p>
          </div>
          <a href="#reserve" className="btn btn--ghost" onClick={() => window.dispatchEvent(new CustomEvent('lavish:hour', { detail: hour }))}>
            Reserve for {fmt(hour)}
          </a>
        </div>

        <div className="anyhour__dialwrap" data-reveal>
          <svg
            ref={svg}
            className="anyhour__dial"
            viewBox="0 0 320 320"
            role="slider"
            tabIndex={0}
            aria-label="Choose an hour of the day"
            aria-valuemin={0}
            aria-valuemax={23}
            aria-valuenow={hour}
            aria-valuetext={`${fmt(hour)} — ${mood.name}`}
            onKeyDown={onKey}
            onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e) }}
            onPointerMove={(e) => dragging.current && fromPointer(e)}
            onPointerUp={() => { dragging.current = false }}
            onPointerCancel={() => { dragging.current = false }}
          >
            <circle cx="160" cy="160" r={R} className="anyhour__track" />
            <circle
              cx="160" cy="160" r={R}
              className="anyhour__progress"
              strokeDasharray={`${arc} ${2 * Math.PI * R}`}
              transform="rotate(-90 160 160)"
            />
            {Array.from({ length: 24 }, (_, i) => {
              const a = (i / 24) * Math.PI * 2
              const long = i % 6 === 0
              const r1 = long ? 104 : 110, r2 = 116
              return (
                <line key={i}
                  x1={160 + r1 * Math.sin(a)} y1={160 - r1 * Math.cos(a)}
                  x2={160 + r2 * Math.sin(a)} y2={160 - r2 * Math.cos(a)}
                  className={`anyhour__tick ${long ? 'is-long' : ''} ${i === hour ? 'is-on' : ''}`} />
              )
            })}
            {[['12 AM', 0], ['6 AM', 6], ['12 PM', 12], ['6 PM', 18]].map(([t, i]) => {
              const a = (i / 24) * Math.PI * 2
              return <text key={t} x={160 + 86 * Math.sin(a)} y={164 - 86 * Math.cos(a)} className="anyhour__label">{t}</text>
            })}
            <text x="160" y="158" className="anyhour__center">{fmt(hour).replace(':00', '')}</text>
            <text x="160" y="184" className="anyhour__centersub">Open</text>
            <circle cx={kx} cy={ky} r="13" className="anyhour__knob" />
            <circle cx={kx} cy={ky} r="4" className="anyhour__knobdot" />
          </svg>
          <p className="anyhour__hint">Drag the dial</p>
        </div>
      </div>
    </div>
  )
}
