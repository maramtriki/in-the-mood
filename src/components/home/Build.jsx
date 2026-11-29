import { useNavigate } from 'react-router-dom'
import { useApp } from '../../context/store.jsx'
import Icon from '../Icon.jsx'
import Reveal from '../Reveal.jsx'

export default function Build() {
  const { setDraft } = useApp(); const nav = useNavigate()
  const go = on => { setDraft(d => ({ ...d, on })); nav('/box') }
  const C = [['strawcone', 'Parfums', 'De 1 à 6 litres, 1 à 6 parfums.', { parfums: true, toppings: false, cornet: false }],
    ['choco', 'Toppings', 'Sauces, biscuits, fruits secs, brownie…', { parfums: false, toppings: true, cornet: false }],
    ['cone', 'Cornets', 'Cornets, bubble waffle, brioche, coupe…', { parfums: false, toppings: false, cornet: true }]]
  return (
    <section className="sec" id="build">
      <Reveal><span className="script">Build your scoop</span><h2>Compose comme tu le sens</h2>
        <p className="sub">Un parfum seul, un topping seul, un cornet seul, ou tout ensemble. À toi de jouer.</p></Reveal>
      <div className="trio">{C.map(([e, t, d, on], i) => (
        <Reveal key={t} delay={i * .12}><button className="step" onClick={() => go(on)}><span className="stepico"><Icon n={e} /></span><h3>{t}</h3><p>{d}</p><b>Choisir →</b></button></Reveal>))}</div>
    </section>
  )
}
