import { Link } from 'react-router-dom'
import Reveal from '../Reveal.jsx'

export default function Story() {
  return (
    <section className="sec story" id="histoire">
      <Reveal className="sphoto"><img src="/images/mood/geant.webp" alt="Un cornet géant qui fond" loading="lazy" /></Reveal>
      <Reveal delay={.1}><span className="script">Notre histoire</span><h2>Une glace pour chaque humeur</h2>
        <p>In The Mood est né d’une idée simple : on ne mange pas la même glace un jour de soleil, de fatigue ou de fête. Alors on a imaginé des parfums pour chaque mood, avec les valeurs nutritionnelles affichées, des box à composer et une livraison dans toute la Tunisie.</p>
        <div className="row"><Link className="btn" to="/quiz">Trouve ton parfum</Link><Link className="btn ghost" to="/regime">Version légère</Link></div></Reveal>
    </section>
  )
}
