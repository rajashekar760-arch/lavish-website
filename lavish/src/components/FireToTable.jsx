import { photos, srcSetFor } from '../data/restaurant'
import { useSectionProgress } from '../hooks'
import Embers from './Embers'

// TODO: refine this copy with the owners' own kitchen story.
const chapters = [
  { k: 'Spice', title: 'Every great plate begins with whole spice.', body: 'Cardamom, clove, cinnamon, star anise — the quiet foundation beneath every bold flavour.', img: photos.storySpice, alt: 'Whole spices on a dark surface' },
  { k: 'Fire', title: 'Then comes the fire.', body: 'Heat that chars the edges and keeps the heart tender — the language of the tandoor.', img: photos.storyFire, alt: 'Kebabs charring over the coals' },
  { k: 'Dum', title: 'Patience, under a sealed lid.', body: 'Rice and aroma, layered and left to steam. Some things simply cannot be hurried.', img: photos.storyDum, alt: 'Biryani in a serving bowl' },
  { k: 'Table', title: 'And finally, your table.', body: 'Noon or three in the morning — our doors are open around the clock, so the lid lifts whenever you arrive.', img: photos.storyTable, alt: 'A meal served on a banana leaf' },
]

/**
 * Signature scroll experience: the section pins while four chapters of the
 * kitchen story play out. Each photograph opens like a lid being lifted.
 */
export default function FireToTable() {
  const [ref, p] = useSectionProgress()
  const n = chapters.length
  const pos = p * n // 0 → 4
  const idx = Math.min(n - 1, Math.floor(pos))

  return (
    <section className="ftt" ref={ref} aria-label="From fire to table — our kitchen story">
      <div className="ftt__sticky">
        <Embers density={0.6} className="ftt__embers" />

        <div className="ftt__visual">
          {chapters.map((c, i) => {
            // each image opens (iris) during the first 45% of its chapter
            const local = Math.max(0, Math.min(1, (pos - i) / 0.45))
            const r = i === 0 ? 75 : local * 75
            return (
              <figure
                key={c.k}
                className="ftt__frame"
                style={{ clipPath: `circle(${r}% at 50% 60%)`, zIndex: i, '--z': 1.15 - local * 0.15 }}
              >
                <img src={c.img} srcSet={srcSetFor(c.img, [600, 1000, 1400])} sizes="(max-width: 900px) 100vw, 55vw" alt={c.alt} loading={i === 0 ? "eager" : "lazy"} decoding="async" onError={(e) => { e.currentTarget.style.visibility = "hidden" }} />
              </figure>
            )
          })}
          <div className="ftt__vignette" />
          <span className="ftt__num" aria-hidden="true">0{idx + 1}</span>
        </div>

        <div className="ftt__copy">
          <p className="eyebrow">From fire to table</p>
          <div className="ftt__texts">
            {chapters.map((c, i) => (
              <div key={c.k} className={`ftt__text ${i === idx ? 'is-on' : i < idx ? 'is-past' : ''}`} aria-hidden={i !== idx}>
                <h2>{c.title}</h2>
                <p>{c.body}</p>
              </div>
            ))}
          </div>
          <ol className="ftt__rail" aria-label="Chapters">
            {chapters.map((c, i) => {
              const fill = Math.max(0, Math.min(1, pos - i))
              return (
                <li key={c.k} className={i === idx ? 'is-on' : ''}>
                  <span className="ftt__railbar"><span style={{ transform: `scaleX(${fill})` }} /></span>
                  <span className="ftt__raillabel">{c.k}</span>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
