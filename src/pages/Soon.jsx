import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/store.jsx'
import { API, H } from '../services/api.js'
import Icon from '../components/Icon.jsx'

const POPS = [['caramel-beurre-sale', 'Caramel beurre salé'], ['chocolat-au-lait', 'Chocolat au lait'], ['chocolat-noir', 'Chocolat noir'], ['chocolat-blanc', 'Chocolat blanc'],
  ['vanille', 'Vanille'], ['noisette', 'Noisette'], ['pistache', 'Pistache'], ['chewing-gum', 'Chewing-gum']]

export default function Soon() {
  const { notify } = useApp(); const [email, setEmail] = useState(''); const [done, setDone] = useState(false)
  const submit = async e => {
    e.preventDefault()
    try {
      const r = await fetch(API + '/waitlist', { method: 'POST', headers: H, body: JSON.stringify({ email, date: new Date().toISOString() }) })
      if (!r.ok) throw new Error()
      setDone(true); setEmail('')
    } catch { notify('Inscription impossible pour le moment') }
  }
  return (
    <main className="soon">
      <div className="sbg" aria-hidden="true"><span>Coming</span><span>soon</span></div>
      <img className="sdeco s1" src="/images/icepop/bow.webp" alt="" aria-hidden="true" />
      <img className="sdeco s2" src="/images/icepop/cherry.webp" alt="" aria-hidden="true" />
      <div className="inner">
        <span className="script">Oups…</span>
        <span className="chip">Erreur 404</span>
        <h1>Page introuvable</h1>
        <p className="lead">Cette page n’existe pas encore, mais pour une bonne raison : nos <b>Ice Pop</b> arrivent bientôt.</p>
        <div className="stick">Coming soon · Bientôt disponible</div>
        <div className="pops">{POPS.map(([s, n], i) => (
          <figure key={s} style={{ '--i': i }}><img src={`/images/icepop/${s}.webp`} alt={`Ice Pop ${n}`} loading="lazy" /><figcaption>{n}</figcaption></figure>))}</div>
        <p>Des bâtonnets glacés à croquer, en 8 parfums. Laisse ton e-mail, on te prévient dès l’ouverture.</p>
        {done ? <p className="ok">Merci ! On te prévient dès que les Ice Pop sont là.</p> : (
          <form className="wl" onSubmit={submit}><input required type="email" placeholder="Ton e-mail" value={email} onChange={e => setEmail(e.target.value)} />
            <button className="btn">Me prévenir</button></form>)}
        <div className="row center"><Link className="btn" to="/">Retour à l’accueil</Link><Link className="btn ghost" to="/glaces">Voir les parfums</Link></div>
      </div>
      <div className="sbadge soonb" aria-hidden="true"><svg className="spin" viewBox="0 0 120 120"><defs><path id="ring2" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
        <text><textPath href="#ring2">Ice Pop • coming soon • bientôt •</textPath></text></svg><Icon n="cone" /></div>
    </main>
  )
}
