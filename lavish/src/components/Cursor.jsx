import { useEffect, useRef } from 'react'

/** A soft gold ring that trails the pointer on desktop. Native cursor stays visible. */
export default function Cursor() {
  const ring = useRef(null)
  const dot = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return
    document.documentElement.classList.add('has-cursor')
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      ring.current?.classList.remove('is-hidden'); dot.current?.classList.remove('is-hidden')
      x = e.clientX; y = e.clientY
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      const hot = e.target.closest?.('a, button, [role="button"], input, select, textarea, label, .is-hot')
      ring.current?.classList.toggle('is-hot', !!hot)
      const view = e.target.closest?.('[data-cursor="view"]')
      ring.current?.classList.toggle('is-view', !!view)
    }
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    const leave = () => ring.current?.classList.add('is-hidden')
    const enter = () => ring.current?.classList.remove('is-hidden')
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    document.addEventListener('pointerenter', enter)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      document.removeEventListener('pointerenter', enter)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cursor-ring is-hidden" aria-hidden="true"><span>View</span></div>
      <div ref={dot} className="cursor-dot is-hidden" aria-hidden="true" />
    </>
  )
}
