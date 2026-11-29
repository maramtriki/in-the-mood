import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCol } from '../../context/store.jsx'
import { API, H } from '../../services/api.js'
import FormField from './FormField.jsx'
import Loading from '../Loading.jsx'
import Modal from '../Modal.jsx'

export default function Crud({ col, fields, blank }) {
  const [rows, load, , loading] = useCol(col); const [f, setF] = useState(null); const [q, setQ] = useState('')
  const nav = useNavigate(); const isProd = col === 'products' // les parfums ont leurs propres pages
  const add = () => isProd ? nav('/glaces/nouveau') : setF(blank)
  const edit = r => isProd ? nav(`/glaces/${r.id}/modifier`) : setF(r)
  const save = async e => {
    e.preventDefault()
    const body = col === 'products' ? { ...f, disponible: f.disponible && f.stock > 0 } : f
    await fetch(`${API}/${col}${f.id ? '/' + f.id : ''}`, { method: f.id ? 'PUT' : 'POST', headers: H, body: JSON.stringify(body) })
    setF(null); load()
  }
  const del = async id => { if (confirm('Supprimer cet élément ?')) { await fetch(`${API}/${col}/${id}`, { method: 'DELETE' }); load() } }
  const show = r => fields.filter(x => x.t !== 'area').slice(0, 4).map(x => x.t === 'bool' ? (r[x.k] ? 'oui' : 'non') : r[x.k]).join(' · ')
  return (
    <>
      <div className="row"><input placeholder="Filtrer…" value={q} onChange={e => setQ(e.target.value)} /><button className="btn" onClick={add}>+ Ajouter</button></div>
      {loading && <Loading />}
      {rows.filter(r => JSON.stringify(r).toLowerCase().includes(q.toLowerCase())).map(r => (
        <div key={r.id} className="line"><div className="grow"><b>{isProd ? <Link to={`/glaces/${r.id}`}>{r.nom}</Link> : (r.nom || r.titre || r.email || r.texte?.slice(0, 50))}</b><small>{show(r)}</small></div>
          <button className="btn ghost sm" onClick={() => edit(r)}>Modifier</button><button className="btn ghost sm" onClick={() => del(r.id)}>Supprimer</button></div>))}
      {f && <Modal className="sheet wide" onClose={() => setF(null)}><form className="fgrid" onSubmit={save}>
        {fields.map(x => <FormField key={x.k} x={x} v={f[x.k]} set={v => setF({ ...f, [x.k]: v })} />)}
        <div className="row"><button className="btn">Enregistrer</button><button type="button" className="btn ghost" onClick={() => setF(null)}>Annuler</button></div></form></Modal>}
    </>
  )
}
