import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../context/store.jsx'
import { getProduct, updateProduct } from '../services/productService.js'
import ProductForm from '../components/ProductForm.jsx'
import Loading from '../components/Loading.jsx'

export default function EditProduct() {
  const { id } = useParams(); const nav = useNavigate(); const { notify } = useApp()
  const [p, setP] = useState(null); const [err, setErr] = useState('')
  useEffect(() => { getProduct(id).then(setP).catch(() => setErr('Parfum introuvable ou API indisponible')) }, [id])
  const save = async data => {
    try {
      await updateProduct(id, data)
      notify('Parfum modifié')
      nav(`/glaces/${id}`)
    } catch { notify('Modification impossible : API indisponible') }
  }
  return (
    <main className="page">
      <span className="script">Admin</span><h1>Modifier le parfum</h1>
      {err ? <p className="err">{err}</p> : !p ? <Loading /> : (
        <ProductForm initial={p} submitLabel="Enregistrer" onSubmit={save} onCancel={() => nav(-1)} />)}
    </main>
  )
}
