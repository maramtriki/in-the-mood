import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCol } from '../../context/store.jsx'
import { short } from '../../utils/helpers.js'
import FlavorModal from '../FlavorModal.jsx'
import Icon from '../Icon.jsx'
import Img from '../Img.jsx'
import Macros from '../Macros.jsx'

const FEAT = ['vanille', 'fraise', 'pistache-royale', 'kinder-bueno', 'mangue-passion', 'oreo']

export default function Hero() {
  const [ps] = useCol('products')
  const f = FEAT.map(s => ps.find(p => p.slug === s)).filter(Boolean)
  const [i, setI] = useState(0); const [open, setOpen] = useState(false)
  useEffect(() => { if (!f.length || open) return; const t = setInterval(() => setI(x => (x + 1) % f.length), 5500); return () => clearInterval(t) }, [f.length, i, open])
  const p = f[i]
  const go = d => setI(x => (x + d + f.length) % f.length)
  return (
    <section className="hero" style={{ '--c': p?.couleur || '#E89AA8' }}>
      <div className="wm" aria-hidden="true">Choose your mood</div>
      {Array.from({ length: 14 }, (_, k) => <span key={k} className="conf" style={{ '--k': k }} />)}
      {p && <>
        <div className="hl">
          <span className="script">Made with love</span>
          <h1 key={p.id}>{p.nom}</h1>
          <p key={'d' + p.id} className="fadeup">{short(p)}.</p>
          <Macros p={p} />
          <div className="row"><Link className="btn" to="/box">Composer ma box</Link><Link className="btn ghost" to="/glaces">Tous les parfums</Link><button className="btn ghost" onClick={() => setOpen(true)}>Détails</button></div>
        </div>
        <div className="hc">
          <div className="circle" />
          <Img key={p.id} p={p} className="hcone" />
          <div className="sbadge" aria-hidden="true"><svg className="spin" viewBox="0 0 120 120"><defs><path id="ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
            <text><textPath href="#ring">Livraison partout en Tunisie • 24 gouvernorats •</textPath></text></svg><Icon n="strawcone" /></div>
        </div>
        <div className="hr">
          {f.map((x, k) => <button key={x.id} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={x.nom}><Img p={x} /></button>)}
          <div className="arrows"><button onClick={() => go(-1)} aria-label="Précédent">←</button><button onClick={() => go(1)} aria-label="Suivant">→</button></div>
        </div>
      </>}
      {open && p && <FlavorModal p={p} onClose={() => setOpen(false)} />}
    </section>
  )
}
