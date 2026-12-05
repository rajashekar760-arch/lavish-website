import { useEffect, useRef } from 'react'

/** Slow-rising embers from a tandoor — a subtle canvas layer. Pauses offscreen. */
export default function Embers({ density = 1, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    let w = 0, h = 0, raf = 0, running = true
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let parts = []

    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(70, (w * h) / 22000) * density)
      parts = Array.from({ length: n }, () => spawn(true))
    }
    const spawn = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: Math.random() * 1.6 + 0.4,
      vy: Math.random() * 0.45 + 0.15,
      sway: Math.random() * 0.8 + 0.2,
      ph: Math.random() * Math.PI * 2,
      life: Math.random() * 0.6 + 0.4,
    })

    const tick = (t) => {
      if (!running) return
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        p.y -= p.vy
        p.x += Math.sin(t / 1400 + p.ph) * p.sway * 0.35
        const fade = Math.max(0, Math.min(1, p.y / h)) * p.life
        if (p.y < -10) Object.assign(p, spawn(false))
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4)
        g.addColorStop(0, `rgba(255,196,120,${0.9 * fade})`)
        g.addColorStop(0.4, `rgba(232,128,58,${0.35 * fade})`)
        g.addColorStop(1, 'rgba(232,128,58,0)')
        ctx.fillStyle = g
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2); ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }

    resize()
    const ro = new ResizeObserver(resize); ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting
      if (running) { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick) }
    })
    io.observe(canvas)
    raf = requestAnimationFrame(tick)
    return () => { running = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [density])

  return <canvas ref={ref} className={`embers ${className}`} aria-hidden="true" />
}
