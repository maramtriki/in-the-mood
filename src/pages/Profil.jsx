import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { dt, fmt, useApp, useCol } from '../context/store.jsx'
import { API } from '../services/api.js'
import { phoneOk } from '../utils/helpers.js'
import DeliveryFields from '../components/DeliveryFields.jsx'
import Modal from '../components/Modal.jsx'

export default function Profil() {
  const { user, logout, updateUser } = useApp(); const [govs] = useCol('gouvernorats')
  const [orders, setO] = useState([]); const [sel, setSel] = useState(null); const [edit, setEdit] = useState(false); const [f, setF] = useState({})
  useEffect(() => { user && fetch(`${API}/orders?userId=${user.id}&_sort=date&_order=desc`).then(r => r.json()).then(setO).catch(() => {}) }, [user])
  if (!user) return <Navigate to="/connexion" />
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const save = async e => { e.preventDefault(); if (!phoneOk(f.tel)) return alert('Numéro invalide'); await updateUser(f); setEdit(false) }
  return (
    <main className="page">
      <span className="script">Mon espace</span><h1>Salut {user.nom.split(' ')[0]}</h1>
      <div className="panel info">
        {edit ? (
          <form className="auth" onSubmit={save}><DeliveryFields f={f} set={set} govs={govs} />
            <div className="row"><button className="btn">Enregistrer</button><button type="button" className="btn ghost" onClick={() => setEdit(false)}>Annuler</button></div></form>
        ) : <>
          <p><b>Nom</b> {user.nom}</p><p><b>E-mail</b> {user.email}</p><p><b>Téléphone</b> {user.tel || '—'}</p>
          <p><b>Livraison</b> {user.adresse ? `${user.adresse}, ${user.ville}, ${user.gouvernorat}` : '—'}</p>
          <p><b>Compte créé le</b> {user.createdAt ? fmt(user.createdAt) : '—'}</p><p><b>Commandes effectuées</b> {orders.length}</p>
          <div className="row"><button className="btn" onClick={() => { setF({ tel: user.tel || '', gouvernorat: user.gouvernorat || '', ville: user.ville || '', adresse: user.adresse || '' }); setEdit(true) }}>Modifier ma livraison</button>
            <button className="btn ghost" onClick={logout}>Se déconnecter</button></div></>}
      </div>
      <h2>Mes commandes</h2>
      {!orders.length && <p className="sub">Aucune commande. <Link to="/box">Compose ta première box</Link>.</p>}
      {orders.map(o => (
        <div key={o.id} className="line"><div className="grow"><b>{o.numero}</b><small>{fmt(o.date)} · {o.statut}</small></div>
          <b>{dt(o.total)}</b><button className="btn ghost sm" onClick={() => setSel(o)}>Facture</button></div>))}
      {sel && (
        <Modal className="sheet invoice" onClose={() => setSel(null)}>
          <h2>Facture {sel.numero}</h2><p>{fmt(sel.date)}<br />{user.nom} · {sel.client?.tel}<br />{sel.livraison?.adresse}, {sel.livraison?.ville}, {sel.livraison?.gouvernorat}</p>
          {sel.items.map(i => <div key={i.uid} className="line"><div className="grow"><b>{i.label}</b><small>{[...i.flavors, ...i.toppings, i.container].filter(Boolean).join(', ')}</small></div><b>{dt(i.prix)}</b></div>)}
          <p className="sline">Sous-total {dt(sel.sousTotal ?? sel.total)} · Livraison {dt(sel.frais ?? 0)}</p>
          <div className="price"><span>Total</span><b>{dt(sel.total)}</b></div>
          <div className="row noprint"><button className="btn" onClick={() => window.print()}>Imprimer</button><button className="btn ghost" onClick={() => setSel(null)}>Fermer</button></div>
        </Modal>)}
    </main>
  )
}
