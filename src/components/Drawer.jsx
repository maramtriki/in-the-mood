import { Link, useNavigate } from 'react-router-dom'
import { dt, useApp, useCol } from '../context/store.jsx'

export default function Drawer() {
  const { drawer, setDrawer, cart, setCart, checkout, user } = useApp(); const [govs] = useCol('gouvernorats'); const [st] = useCol('settings'); const nav = useNavigate()
  const sub = cart.reduce((s, i) => s + i.prix, 0); const g = govs.find(x => x.nom === user?.gouvernorat)
  const free = st.livraisonGratuiteDes && sub >= st.livraisonGratuiteDes; const frais = free ? 0 : (g?.frais ?? 0)
  const go = () => {
    if (!user) { setDrawer(false); nav('/connexion'); return }
    if (!user.gouvernorat || !user.tel || !user.adresse) { setDrawer(false); nav('/profil'); return }
    checkout({ sub, frais })
  }
  return (
    <>
      <div className={'veil' + (drawer ? ' open' : '')} onClick={() => setDrawer(false)} />
      <aside className={'drawer' + (drawer ? ' open' : '')} aria-hidden={!drawer}>
        <div className="row between"><h2>Mon panier</h2><button className="x" onClick={() => setDrawer(false)} aria-label="Fermer">✕</button></div>
        {!cart.length && <p className="sub">Ton panier est vide. <Link to="/box" onClick={() => setDrawer(false)}>Compose une box</Link></p>}
        {cart.map(i => (
          <div key={i.uid} className="line"><div className="grow"><b>{i.label}</b><small>{[...i.flavors, ...i.toppings, i.container].filter(Boolean).join(', ')}</small></div>
            <b>{dt(i.prix)}</b><button className="x" aria-label="Retirer" onClick={() => setCart(c => c.filter(x => x.uid !== i.uid))}>✕</button></div>))}
        {!!cart.length && <>
          <p className="sline">Sous-total {dt(sub)}<br />Livraison {user?.gouvernorat ? `(${user.gouvernorat})` : ''} : {user?.gouvernorat ? (free ? 'offerte' : dt(frais)) : 'connecte-toi pour la calculer'}</p>
          <div className="price"><span>Total</span><b>{dt(sub + frais)}</b></div>
          <button className="btn full" onClick={go}>{!user ? 'Se connecter pour commander' : (!user.gouvernorat || !user.tel || !user.adresse) ? 'Compléter ma livraison' : 'Valider la commande'}</button></>}
      </aside>
    </>
  )
}
