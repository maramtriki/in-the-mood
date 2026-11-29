import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useApp, useCol } from '../context/store.jsx'
import FlavorCard from '../components/FlavorCard.jsx'
import FlavorModal from '../components/FlavorModal.jsx'
import Loading from '../components/Loading.jsx'

export default function Glaces({ diet }) {
  const [all, , err, loading] = useCol('products'); const { favs } = useApp(); const loc = useLocation()
  const [sel, setSel] = useState(null); const [q, setQ] = useState('')
  const [cat, setCat] = useState('Tous'); const [sort, setSort] = useState(diet ? 'score' : 'nom')
  const [max, setMax] = useState(300); const [dispo, setDispo] = useState(false)
  useEffect(() => { setCat(new URLSearchParams(loc.search).get('fav') ? 'Favoris' : 'Tous') }, [loc.search])
  useEffect(() => setSort(diet ? 'score' : 'nom'), [diet])
  const cats = ['Tous', 'Favoris', ...new Set(all.map(p => p.categorie))]
  const list = useMemo(() => {
    const s = { nom: (a, b) => a.nom.localeCompare(b.nom), cal: (a, b) => a.calories - b.calories, pro: (a, b) => b.proteines - a.proteines,
      score: (a, b) => b.proteines / b.calories - a.proteines / a.calories }[sort]
    return all.filter(p => (cat === 'Tous' || (cat === 'Favoris' ? favs.includes(p.id) : p.categorie === cat))
      && p.nom.toLowerCase().includes(q.toLowerCase()) && p.calories <= max && (!dispo || p.disponible)
      && (!diet || p.calories <= 140 || p.categorie === 'Protéinés')).sort(s)
  }, [all, q, cat, sort, max, dispo, diet, favs])
  return (
    <main className="page">
      <span className="script">{diet ? 'Light & protéiné' : 'Our flavours'}</span>
      <h1>{diet ? 'Glaces régime' : 'Nos parfums'}</h1>
      <p className="sub">{diet ? 'Moins de calories, plus de protéines : classées par ratio protéines/kcal.' : 'Survole une photo pour voir les valeurs, clique pour l’ajouter à ta box.'}</p>
      {err && <p className="err">API indisponible : lance <code>npm run api</code> dans un terminal.</p>}
      {loading && <Loading />}
      <div className="tools">
        <input placeholder="Rechercher un parfum…" value={q} onChange={e => setQ(e.target.value)} />
        <select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="nom">Nom A-Z</option><option value="cal">Moins de calories</option>
          <option value="pro">Plus de protéines</option><option value="score">Meilleur ratio protéines/kcal</option></select>
        <label>Max {max} kcal <input type="range" min="80" max="300" step="10" value={max} onChange={e => setMax(+e.target.value)} /></label>
        <label className="chk"><input type="checkbox" checked={dispo} onChange={e => setDispo(e.target.checked)} /> En stock</label>
      </div>
      <div className="chips">{cats.map(c => <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div className="fgrid">{list.map((p, i) => <FlavorCard key={p.id} p={p} i={i} onOpen={setSel} />)}</div>
      {!list.length && !err && !loading && <p className="sub">Aucun parfum ne correspond. Élargis tes filtres.</p>}
      {sel && <FlavorModal p={sel} onClose={() => setSel(null)} />}
    </main>
  )
}
