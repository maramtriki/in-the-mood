import { Link } from 'react-router-dom'
import { useCol } from '../../context/store.jsx'
import Reveal from '../Reveal.jsx'

export default function Offers() {
  const [o] = useCol('offers')
  return (
    <section className="sec" id="offres"><Reveal><span className="script">Special offers</span><h2>Petites gourmandises</h2></Reveal>
      <div className="trio">{o.map((x, i) => (
        <Reveal key={x.id} delay={i * .12}><div className="offer"><b className="badge">{x.badge}</b><h3>{x.titre}</h3><p>{x.texte}</p><Link className="btn" to="/box">J’en profite</Link></div></Reveal>))}</div>
    </section>
  )
}
