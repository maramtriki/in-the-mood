import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp, useCol } from '../context/store.jsx'
import FlavorModal from '../components/FlavorModal.jsx'
import Img from '../components/Img.jsx'
import Macros from '../components/Macros.jsx'

const Q = [
  { q: 'Ton mood du moment ?', o: [['Solaire', 'Fruités'], ['Gourmand', 'Chocolat'], ['Cocooning', 'Doux'], ['Sportif', 'Protéinés']] },
  { q: 'Ton dessert idéal ?', o: [['Tarte aux fruits', 'Fruités'], ['Cookie ou brownie', 'Gourmands'], ['Crème vanille', 'Doux'], ['Yaourt protéiné', 'Protéinés']] },
  { q: 'Ton week-end ?', o: [['Plage', 'Fruités'], ['Soirée film', 'Gourmands'], ['Grasse mat', 'Doux'], ['Salle de sport', 'Protéinés']] },
  { q: 'Ta couleur ?', o: [['Rose, rouge', 'Fruités'], ['Marron', 'Chocolat'], ['Beige', 'Doux'], ['Vert, bleu', 'Protéinés']] },
]

export default function Quiz() {
  const [all] = useCol('products'); const { setDraft } = useApp(); const nav = useNavigate()
  const [step, setStep] = useState(0); const [tally, setTally] = useState({}); const [run, setRun] = useState(0); const [info, setInfo] = useState(null)
  const done = step >= Q.length
  const res = useMemo(() => {
    if (!done || !all.length) return null
    const top = Object.entries(tally).sort((a, b) => b[1] - a[1])[0][0]
    const l = all.filter(p => p.categorie === top && p.disponible)
    return l[Math.floor(Math.random() * l.length)]
  }, [done, all, run])
  const pick = c => { setTally(t => ({ ...t, [c]: (t[c] || 0) + 1 })); setStep(s => s + 1) }
  return (
    <main className="page quiz">
      <span className="script">Quiz</span><h1>Quel est ton parfum idéal ?</h1>
      <div className="progress"><i style={{ width: Math.min(step / Q.length, 1) * 100 + '%' }} /></div>
      {!done ? (
        <div key={step} className="qcard"><small>Question {step + 1} sur {Q.length}</small><h2>{Q[step].q}</h2>
          <div className="qopts">{Q[step].o.map(([t, c]) => <button key={t} onClick={() => pick(c)}>{t}</button>)}</div></div>
      ) : res ? (
        <div className="qcard result" style={{ '--c': res.couleur }}><small>Ton parfum idéal</small><h2>{res.nom}</h2>
          <div className="mimg"><Img p={res} /></div><Macros p={res} />
          <div className="row center"><button className="btn" onClick={() => { setDraft(d => ({ ...d, on: { ...d.on, parfums: true }, boxId: '1l-1', flavors: [res.id] })); nav('/box') }}>Mettre dans ma box</button>
            <button className="btn ghost" onClick={() => setInfo(res)}>Voir le détail</button>
            <button className="btn ghost" onClick={() => { setStep(0); setTally({}); setRun(r => r + 1) }}>Recommencer</button></div></div>
      ) : <p>Chargement…</p>}
      {info && <FlavorModal p={info} onClose={() => setInfo(null)} />}
    </main>
  )
}
