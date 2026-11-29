import { API, H } from './api.js'

// Lance une erreur si la réponse HTTP n'est pas OK (404, 500…)
const check = r => { if (!r.ok) throw new Error('Erreur API'); return r }

export const getProduct = id => fetch(`${API}/products/${id}`).then(check).then(r => r.json())
export const createProduct = data => fetch(`${API}/products`, { method: 'POST', headers: H, body: JSON.stringify(data) }).then(check)
export const updateProduct = (id, data) => fetch(`${API}/products/${id}`, { method: 'PUT', headers: H, body: JSON.stringify(data) }).then(check)
export const deleteProduct = id => fetch(`${API}/products/${id}`, { method: 'DELETE' }).then(check)
