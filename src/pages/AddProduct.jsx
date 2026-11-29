import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/store.jsx'
import { createProduct } from '../services/productService.js'
import ProductForm from '../components/ProductForm.jsx'

export default function AddProduct() {
  const nav = useNavigate(); const { notify } = useApp()
  const add = async data => {
    try {
      await createProduct(data)
      notify('Parfum ajouté')
      nav('/glaces') // navigation programmatique après l'ajout
    } catch { notify('Ajout impossible : API indisponible') }
  }
  return (
    <main className="page">
      <span className="script">Admin</span><h1>Ajouter un parfum</h1>
      <ProductForm submitLabel="Ajouter" onSubmit={add} onCancel={() => nav(-1)} />
    </main>
  )
}
