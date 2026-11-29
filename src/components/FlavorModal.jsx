import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BOXES, dt, useApp } from '../context/store.jsx'
import { short } from '../utils/helpers.js'
import Bar from './Bar.jsx'
import Img from './Img.jsx'
import Modal from './Modal.jsx'

export default function FlavorModal({ p, onClose, onAdd }) {
  const { setDraft } = useApp(); const nav = useNavigate(); const [step, setStep] = useState('info')
  const pick = b => {
    setDraft(d => {
      const same = d.boxId === b.id && d.on.parfums && d.flavors.length < b.n
      return { ...d, on: { ...d.on, parfums: true }, boxId: b.id, flavors: same ? [...d.flavors, p.id] : [p.id] }
    })
    onClose(); nav('/box')
  }
  const add = () => { if (onAdd) { onAdd(p); onClose() } else setStep('box') }
  return (
    <Modal onClose={onClose} style={{ '--c': p.couleur }}>
      <button className="x" onClick={onClose} aria-label="Fermer">✕</button>
      {step === 'info' ? (
        <div className="mflex">
          <div className="mimg"><Img p={p} /></div>
          <div>
            <small>{p.categorie}</small><h2>{p.nom}</h2><p>{short(p)}.</p>
            <Bar l="Calories" v={p.calories} m={300} u="kcal" /><Bar l="Protéines" v={p.proteines} m={12} u="g" />
            <Bar l="Glucides" v={p.glucides} m={35} u="g" /><Bar l="Lipides" v={p.lipides} m={16} u="g" />
            <small>Pour 100 g. Valeurs estimées.</small>
            <div className="row">{p.disponible ? <button className="btn" onClick={add}>Ajouter à ma box</button> : <b className="tag solid">Épuisé</b>}
              <button className="btn ghost" onClick={() => { onClose(); nav(`/glaces/${p.id}`) }}>Fiche complète</button>
              <button className="btn ghost" onClick={onClose}>Non merci</button></div>
          </div>
        </div>
      ) : (
        <><h2>Dans quelle box ?</h2>
          {BOXES.map(b => <button key={b.id} className="opt" onClick={() => pick(b)}><span>{b.label}</span><b>{dt(b.prix)}</b></button>)}
          <button className="btn ghost" onClick={() => setStep('info')}>← Retour</button></>
      )}
    </Modal>
  )
}
