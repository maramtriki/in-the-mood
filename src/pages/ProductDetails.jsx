import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { dt, useApp } from '../context/store.jsx'
import { deleteProduct, getProduct } from '../services/productService.js'
import Img from '../components/Img.jsx'
import Macros from '../components/Macros.jsx'
import Loading from '../components/Loading.jsx'

export default function ProductDetails() {
  const { id } = useParams(); const nav = useNavigate(); const { user, notify } = useApp()
  const [p, setP] = useState(null); const [err, setErr] = useState('')
  useEffect(() => {
    setP(null); setErr('')
    getProduct(id).then(setP).catch(() => setErr('Parfum introuvable ou API indisponible'))
  }, [id])
  const del = async () => {
    if (!confirm('Supprimer ce parfum ?')) return
    try {
      await deleteProduct(id)
      notify('Parfum supprimé')
      nav('/glaces')
    } catch { notify('Suppression impossible : API indisponible') }
  }
  if (err) return <main className="page"><p className="err">{err}</p><Link className="btn" to="/glaces">Retour aux parfums</Link></main>
  if (!p) return <main className="page"><Loading /></main>
  return (
    <main className="page" style={{ '--c': p.couleur }}>
      <span className="script">{p.categorie}</span><h1>{p.nom}</h1>
      <div className="mflex">
        <div className="mimg"><Img p={p} /></div>
        <div>
          <p>{p.description}</p>
          <Macros p={p} />
          <p className="sline"><b>Prix</b> {dt(p.prix)} / L · <b>Stock</b> {p.stock} · {p.disponible ? 'Disponible' : 'Épuisé'}</p>
          <small>Pour 100 g. Valeurs estimées.</small>
          <div className="row">
            <Link className="btn ghost" to="/glaces">← Retour</Link>
            {user?.role === 'admin' && <>
              <Link className="btn" to={`/glaces/${p.id}/modifier`}>Modifier</Link>
              <button className="btn ghost" onClick={del}>Supprimer</button></>}
          </div>
        </div>
      </div>
    </main>
  )
}
