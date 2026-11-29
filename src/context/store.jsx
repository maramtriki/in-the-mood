import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { API, H } from '../services/api.js'

export const BOXES = [
  { id: '1l-1', label: '1 L · 1 parfum', n: 1, prix: 16 },
  { id: '1l-2', label: '1 L · 2 parfums', n: 2, prix: 18 },
  { id: '2l', label: '2 L · 3 parfums', n: 3, prix: 30 },
  { id: '3l', label: '3 L · 4 parfums', n: 4, prix: 44 },
  { id: '4l', label: '4 L · 5 parfums', n: 5, prix: 58 },
  { id: '5l', label: '5 L · 6 parfums', n: 6, prix: 70 },
  { id: '6l', label: '6 L · 6 parfums', n: 6, prix: 82 },
]
export const STATUTS = ['En attente', 'En préparation', 'En livraison', 'Livrée', 'Annulée']
export const dt = n => (Math.round(n * 10) / 10).toString().replace('.', ',') + ' DT'
export const fmt = d => new Date(d).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' })
const ls = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
const NEW = { on: { parfums: true, toppings: false, cornet: false }, boxId: '2l', flavors: [], toppings: [], container: null }
const Ctx = createContext()
export const useApp = () => useContext(Ctx)

export function useCol(name) {
  const [d, setD] = useState([])
  const [err, setErr] = useState(false)
  const [loading, setLoading] = useState(true)
  const load = useCallback(() => fetch(`${API}/${name}`).then(r => r.json()).then(x => { setD(x); setErr(false) }).catch(() => setErr(true)).finally(() => setLoading(false)), [name])
  useEffect(() => { load() }, [load])
  return [d, load, err, loading]
}

export function Provider({ children }) {
  const [theme, setTheme] = useState(ls('theme', 'light'))
  const [user, setUser] = useState(ls('user', null))
  const [cart, setCart] = useState(ls('cart', []))
  const [draft, setDraft] = useState(ls('draft2', NEW))
  const [favs, setFavs] = useState(ls('favs', []))
  const [drawer, setDrawer] = useState(false)
  const [toast, setToast] = useState('')
  const save = (k, v) => localStorage.setItem(k, JSON.stringify(v))
  useEffect(() => { document.documentElement.dataset.theme = theme; save('theme', theme) }, [theme])
  useEffect(() => save('user', user), [user])
  useEffect(() => save('cart', cart), [cart])
  useEffect(() => save('draft2', draft), [draft])
  useEffect(() => save('favs', favs), [favs])

  const notify = m => { setToast(m); setTimeout(() => setToast(''), 2600) }
  const strip = ({ password, ...u }) => u
  const toggleFav = id => setFavs(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id])
  const jget = async u => (await fetch(API + u)).json()

  const login = async (email, password) => {
    try {
      const [u] = await jget(`/users?email=${encodeURIComponent(email)}`)
      if (!u || u.password !== password) return 'E-mail ou mot de passe incorrect'
      setUser(strip(u)); return null
    } catch { return 'API indisponible : lance npm run api' }
  }
  const register = async f => {
    try {
      if ((await jget(`/users?email=${encodeURIComponent(f.email)}`)).length) return 'Cet e-mail est déjà utilisé'
      const u = await (await fetch(API + '/users', { method: 'POST', headers: H, body: JSON.stringify({ ...f, role: 'client', createdAt: new Date().toISOString() }) })).json()
      setUser(strip(u)); return null
    } catch { return 'API indisponible : lance npm run api' }
  }
  const updateUser = async patch => {
    const u = await (await fetch(`${API}/users/${user.id}`, { method: 'PATCH', headers: H, body: JSON.stringify(patch) })).json()
    setUser(strip(u)); notify('Profil mis à jour')
  }
  const logout = () => { setUser(null); setDrawer(false) }
  const addToCart = item => { setCart(c => [...c, { ...item, uid: Date.now() }]); setDrawer(true) }
  const checkout = async ({ sub, frais }) => {
    try {
      await fetch(API + '/orders', { method: 'POST', headers: H, body: JSON.stringify({
        userId: user.id, numero: 'F-' + Date.now().toString().slice(-6), date: new Date().toISOString(), statut: STATUTS[0],
        items: cart, sousTotal: sub, frais, total: sub + frais,
        client: { nom: user.nom, email: user.email, tel: user.tel },
        livraison: { gouvernorat: user.gouvernorat, ville: user.ville, adresse: user.adresse } }) })
      setCart([]); setDrawer(false); notify('Commande validée')
    } catch { notify('Commande impossible : API indisponible') }
  }
  return (
    <Ctx.Provider value={{ theme, setTheme, user, login, register, updateUser, logout, cart, setCart, addToCart, checkout,
      draft, setDraft, favs, toggleFav, drawer, setDrawer, toast, notify, NEW }}>
      {children}
    </Ctx.Provider>
  )
}
