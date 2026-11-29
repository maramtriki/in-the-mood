import { useCol } from '../../context/store.jsx'
import Reveal from '../Reveal.jsx'

export default function Reviews() {
  const [rv] = useCol('reviews')
  if (!rv.length) return null
  return (
    <section className="sec" id="avis"><Reveal><span className="script">Testimonials</span><h2>Ils sont dans le mood</h2></Reveal>
      <div className="marq"><div className="track">{[...rv, ...rv].map((r, i) => (
        <figure key={i} className="rev"><div className="stars">{'★'.repeat(r.note) + '☆'.repeat(5 - r.note)}</div>
          <blockquote>{r.texte}</blockquote><figcaption><b>{r.nom}</b> · {r.ville}</figcaption></figure>))}</div></div>
    </section>
  )
}
