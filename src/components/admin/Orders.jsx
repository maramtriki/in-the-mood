import { dt, fmt, STATUTS, useCol } from '../../context/store.jsx'
import { API, H } from '../../services/api.js'

export default function Orders() {
  const [rows, load] = useCol('orders')
  const set = async (id, statut) => { await fetch(`${API}/orders/${id}`, { method: 'PATCH', headers: H, body: JSON.stringify({ statut }) }); load() }
  return [...rows].reverse().map(o => (
    <div key={o.id} className="line col"><div className="row between"><div><b>{o.numero}</b> · {o.client?.nom}<small>{fmt(o.date)} · {o.client?.tel} · {o.livraison?.adresse}, {o.livraison?.ville}, {o.livraison?.gouvernorat}</small></div>
      <div className="row"><b>{dt(o.total)}</b><select value={o.statut} onChange={e => set(o.id, e.target.value)}>{STATUTS.map(s => <option key={s}>{s}</option>)}</select></div></div>
      <small>{o.items.map(i => `${i.label} (${[...i.flavors, ...i.toppings, i.container].filter(Boolean).join(', ')})`).join(' | ')}</small></div>
  ))
}
