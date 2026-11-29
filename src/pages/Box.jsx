import { useState } from 'react'
import { BOXES, dt, useApp, useCol } from '../context/store.jsx'
import { sum } from '../utils/helpers.js'
import FlavorModal from '../components/FlavorModal.jsx'
import Icon from '../components/Icon.jsx'
import Img from '../components/Img.jsx'
import NutritionSum from '../components/NutritionSum.jsx'
import OptionButton from '../components/OptionButton.jsx'

export default function Box() {
  const [prods] = useCol('products'), [tops] = useCol('toppings'), [conts] = useCol('containers')
  const { draft: d, setDraft, addToCart } = useApp(); const [q, setQ] = useState(''); const [info, setInfo] = useState(null)
  const on = d.on; const b = BOXES.find(x => x.id === d.boxId) || BOXES[2]
  const fl = d.flavors.map(id => prods.find(p => p.id === id)).filter(Boolean)
  const tp = tops.filter(t => d.toppings.includes(t.id)); const ct = conts.find(c => c.id === d.container)
  const full = fl.length >= b.n
  const toggle = k => { const n = { ...on, [k]: !on[k] }; if (n.parfums || n.toppings || n.cornet) setDraft({ ...d, on: n }) }
  const setBox = x => setDraft({ ...d, boxId: x.id, flavors: d.flavors.slice(0, x.n) })
  const add = p => !full && setDraft({ ...d, flavors: [...d.flavors, p.id] })
  const rem = id => { const i = d.flavors.lastIndexOf(id); if (i >= 0) setDraft({ ...d, flavors: d.flavors.filter((_, k) => k !== i) }) }
  const togTop = id => setDraft({ ...d, toppings: d.toppings.includes(id) ? d.toppings.filter(x => x !== id) : [...d.toppings, id] })
  const prix = (on.parfums ? b.prix : 0) + (on.toppings ? sum(tp, 'prix') : 0) + (on.cornet && ct ? ct.prix : 0)
  const ok = (!on.parfums || full) && (!on.toppings || tp.length > 0) && (!on.cornet || ct)
  const missing = on.parfums && !full ? `Encore ${b.n - fl.length} parfum(s) à choisir` : on.toppings && !tp.length ? 'Choisis au moins un topping' : on.cornet && !ct ? 'Choisis un cornet ou un contenant' : ''
  const submit = () => {
    addToCart({ label: [on.parfums && b.label, on.toppings && 'Toppings', on.cornet && 'Cornet / contenant'].filter(Boolean).join(' + '),
      flavors: on.parfums ? fl.map(p => p.nom) : [], toppings: on.toppings ? tp.map(t => t.nom) : [], container: on.cornet && ct ? ct.nom : null, prix })
    setDraft({ ...d, flavors: [], toppings: [], container: null })
  }
  return (
    <main className="page">
      <span className="script">Build your scoop</span><h1>Compose ta box</h1>
      <p className="sub">Que veux-tu ? Coche une ou plusieurs options.</p>
      <div className="sizes mode">{[['parfums', 'Parfums', 'strawcone'], ['toppings', 'Toppings', 'choco'], ['cornet', 'Cornet / contenant', 'cone']].map(([k, t, ic]) => (
        <button key={k} className={on[k] ? 'on' : ''} onClick={() => toggle(k)}><Icon n={ic} /><strong>{t}</strong><small>{on[k] ? 'Activé' : 'Désactivé'}</small></button>))}</div>
      <div className="split">
        <div>
          {on.parfums && <section className="blk"><h2>1. Parfums</h2>
            <div className="sizes">{BOXES.map(x => (
              <button key={x.id} className={x.id === b.id ? 'on' : ''} onClick={() => setBox(x)}><strong>{x.label.split(' · ')[0]}</strong><small>{x.n} parfum{x.n > 1 ? 's' : ''} · {dt(x.prix)}</small></button>))}</div>
            <input className="full" placeholder="Chercher un parfum…" value={q} onChange={e => setQ(e.target.value)} />
            <div className="plist">{prods.filter(p => p.disponible && p.nom.toLowerCase().includes(q.toLowerCase())).map(p => {
              const c = d.flavors.filter(x => x === p.id).length
              return <div className="line" key={p.id}><button className="thumbbtn" onClick={() => setInfo(p)} aria-label={`Détails ${p.nom}`}><Img p={p} className="thumb" /></button><div className="grow"><b>{p.nom}</b><small>{p.calories} kcal · {p.proteines} g prot. · {p.glucides} g carbs · {p.lipides} g fat</small><button className="linkbtn" onClick={() => setInfo(p)}>Voir les détails</button></div>
                <div className="qty"><button disabled={!c} onClick={() => rem(p.id)}>−</button><span>{c}</span><button disabled={full} onClick={() => add(p)}>+</button></div></div>
            })}</div></section>}
          {on.toppings && <section className="blk"><h2>{on.parfums ? '2. ' : ''}Toppings</h2>
            <div className="tags">{tops.map(t => <OptionButton key={t.id} x={t} active={d.toppings.includes(t.id)} onClick={() => togTop(t.id)} />)}</div></section>}
          {on.cornet && <section className="blk"><h2>{on.parfums || on.toppings ? (on.parfums && on.toppings ? '3. ' : '2. ') : ''}Cornet ou contenant</h2>
            {['Cornets', 'Autres contenants'].map(g => <div key={g}><h3>{g}</h3>
              <div className="tags">{conts.filter(c => c.groupe === g).map(c => <OptionButton key={c.id} x={c} active={d.container === c.id} onClick={() => setDraft({ ...d, container: c.id })} />)}</div></div>)}</section>}
        </div>
        <aside className="panel">
          <h2>Ta box</h2>
          {on.parfums && <><div className="slots">{Array.from({ length: b.n }, (_, i) => fl[i]
            ? <button key={i + '-' + fl[i].id} className="slot fill" title="Retirer" onClick={() => rem(fl[i].id)}><Img p={fl[i]} /></button>
            : <div key={i} className="slot" />)}</div>
            <p><b>{fl.length}/{b.n}</b> parfums · {b.label}</p>
            {fl.length > 0 && <p className="sline"><b>Moyenne / 100 g</b> {Math.round(sum(fl, 'calories') / fl.length)} kcal · {Math.round(sum(fl, 'glucides') / fl.length * 10) / 10} g carbs · {Math.round(sum(fl, 'lipides') / fl.length * 10) / 10} g fat · {Math.round(sum(fl, 'proteines') / fl.length * 10) / 10} g prot.</p>}</>}
          {on.toppings && <><p><b>Toppings :</b> {tp.length ? tp.map(t => t.nom).join(', ') : '—'}</p><NutritionSum t="Toppings" l={tp} /></>}
          {on.cornet && <><p><b>Contenant :</b> {ct ? ct.nom : '—'}</p>{ct && <NutritionSum t="Contenant" l={[ct]} />}</>}
          <div className="price"><span>Prix</span><b>{dt(prix)}</b></div>
          <button className="btn full" disabled={!ok} onClick={submit}>{ok ? 'Ajouter au panier' : missing}</button>
        </aside>
      </div>
      {info && <FlavorModal p={info} onClose={() => setInfo(null)} onAdd={add} />}
    </main>
  )
}
