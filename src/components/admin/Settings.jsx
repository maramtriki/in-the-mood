import { useState } from 'react'
import { useCol } from '../../context/store.jsx'
import { API, H } from '../../services/api.js'
import { T } from '../../utils/adminConfig.js'
import FormField from './FormField.jsx'

export default function Settings() {
  const [s, load] = useCol('settings'); const [f, setF] = useState(null)
  const cur = f || s
  const save = async e => { e.preventDefault(); await fetch(API + '/settings', { method: 'PUT', headers: H, body: JSON.stringify(cur) }); setF(null); load() }
  if (!cur.adresse && cur.adresse !== '') return <p className="sub">Chargement…</p>
  return (
    <form className="fgrid panel" onSubmit={save}>
      {Object.keys(cur).map(k => <FormField key={k} x={T(k, typeof cur[k] === 'number' ? 'number' : 'text')} v={cur[k]} set={v => setF({ ...cur, [k]: v })} />)}
      <button className="btn">Enregistrer les réglages</button></form>
  )
}
