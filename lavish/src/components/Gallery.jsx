import { useCallback, useEffect, useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { gallery } from '../data/restaurant'
import Img from './Img'

export default function Gallery() {
  const [open, setOpen] = useState(-1)
  const close = useCallback(() => setOpen(-1), [])
  const step = useCallback((d) => setOpen((i) => (i + d + gallery.length) % gallery.length), [])

  useEffect(() => {
    if (open < 0) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.documentElement.classList.add('is-locked')
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.documentElement.classList.remove('is-locked') }
  }, [open, close, step])

  return (
    <section id="gallery" className="gallery section" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section__head">
          <div>
            <p className="eyebrow" data-reveal>Gallery</p>
            <h2 id="gallery-title" className="display" data-reveal>The room, <em>the plates, the light.</em></h2>
          </div>
        </div>
        <div className="masonry">
          {gallery.map((g, i) => (
            <button
              key={g.src + i}
              className={`masonry__item ${g.tall ? 'is-tall' : ''}`}
              onClick={() => setOpen(i)}
              aria-label={`Open photo: ${g.alt}`}
              data-reveal="mask"
              data-cursor="view"
              style={{ '--d': `${(i % 4) * 80}ms` }}
            >
              <Img src={g.src} alt={g.alt} />
              <span className="masonry__cap">{g.alt}</span>
            </button>
          ))}
        </div>
      </div>

      {open >= 0 && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={gallery[open].alt} onClick={close}>
          <button className="lightbox__btn lightbox__close" onClick={close} aria-label="Close" autoFocus><X size={22} strokeWidth={1.4} /></button>
          <button className="lightbox__btn lightbox__prev" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous photo"><ChevronLeft size={26} strokeWidth={1.2} /></button>
          <figure key={open} className="lightbox__fig" onClick={(e) => e.stopPropagation()}>
            <img src={gallery[open].src.replace(/w=\d+/, 'w=1600')} alt={gallery[open].alt} />
            <figcaption>{gallery[open].alt} <span>{open + 1} / {gallery.length}</span></figcaption>
          </figure>
          <button className="lightbox__btn lightbox__next" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next photo"><ChevronRight size={26} strokeWidth={1.2} /></button>
        </div>
      )}
    </section>
  )
}
