import { useEffect, useState } from 'react'

/**
 * "Lifting the cloche" — a silver-gold dome rises off the platter,
 * steam curls out, and the curtain parts to reveal the site.
 * Shown once per browser session; skipped for reduced-motion users.
 */
export default function Preloader({ onDone }) {
  const [phase, setPhase] = useState('in') // in → lift → out → gone

  useEffect(() => {
    let seen = false
    try { seen = sessionStorage.getItem('lavish-intro') === '1' } catch { /* storage blocked */ }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (seen || reduced) {
      setPhase('gone')
      onDone()
      return
    }
    try { sessionStorage.setItem('lavish-intro', '1') } catch { /* ignore */ }
    document.documentElement.classList.add('is-locked')
    const t1 = setTimeout(() => setPhase('lift'), 900)
    const t2 = setTimeout(() => { setPhase('out'); onDone() }, 2350)
    const t3 = setTimeout(() => {
      setPhase('gone')
      document.documentElement.classList.remove('is-locked')
    }, 3400)
    return () => { [t1, t2, t3].forEach(clearTimeout); document.documentElement.classList.remove('is-locked') }
  }, [onDone])

  if (phase === 'gone') return null

  return (
    <div className={`preloader is-${phase}`} aria-hidden="true">
      <div className="preloader__curtain preloader__curtain--l" />
      <div className="preloader__curtain preloader__curtain--r" />
      <div className="preloader__stage">
        <svg className="cloche" viewBox="0 0 240 200" width="240" height="200">
          <defs>
            <linearGradient id="domeG" x1="0" x2="1">
              <stop offset="0" stopColor="#7a5f33" />
              <stop offset="0.45" stopColor="#e8cf96" />
              <stop offset="0.6" stopColor="#c9a25e" />
              <stop offset="1" stopColor="#5d4524" />
            </linearGradient>
          </defs>
          {/* steam */}
          <g className="cloche__steam" fill="none" stroke="#e8dcc4" strokeWidth="1.4" strokeLinecap="round">
            <path d="M100 120 C 92 100, 112 90, 102 70 S 108 40, 100 24" />
            <path d="M120 122 C 128 100, 110 88, 120 66 S 112 36, 122 18" />
            <path d="M140 120 C 148 102, 130 92, 140 72 S 134 46, 142 30" />
          </g>
          {/* revealed monogram */}
          <image className="cloche__mark" href="/lavish-emblem.webp" x="72" y="74" width="96" height="88" />
          {/* dome */}
          <g className="cloche__dome">
            <path d="M40 162 C 40 108, 78 78, 120 78 C 162 78, 200 108, 200 162 Z" fill="url(#domeG)" />
            <path d="M62 150 C 66 120, 86 100, 110 94" fill="none" stroke="#fff6df" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
            <rect x="112" y="64" width="16" height="16" rx="8" fill="url(#domeG)" />
          </g>
          {/* platter */}
          <rect x="22" y="162" width="196" height="5" rx="2.5" fill="#c9a25e" />
          <rect x="56" y="169" width="128" height="3" rx="1.5" fill="#c9a25e" opacity="0.5" />
        </svg>
        <img className="preloader__word" src="/lavish-wordmark.webp" alt="" width="220" height="39" />
        <p className="preloader__sub">Karimnagar · Open 24 hours</p>
      </div>
    </div>
  )
}
