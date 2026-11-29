import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useApp } from '../context/store.jsx'
import { TABS } from '../utils/adminConfig.js'
import Crud from '../components/admin/Crud.jsx'
import Orders from '../components/admin/Orders.jsx'
import Settings from '../components/admin/Settings.jsx'

export default function Dashboard() {
  const { user } = useApp(); const [tab, setTab] = useState('Commandes')
  if (user?.role !== 'admin') return <Navigate to="/connexion" />
  const names = ['Commandes', ...Object.keys(TABS), 'Réglages']
  return (
    <main className="page">
      <span className="script">Admin</span><h1>Dashboard</h1>
      <div className="chips">{names.map(n => <button key={n} className={n === tab ? 'on' : ''} onClick={() => setTab(n)}>{n}</button>)}</div>
      {tab === 'Commandes' ? <Orders /> : tab === 'Réglages' ? <Settings /> : <Crud key={tab} {...TABS[tab]} />}
    </main>
  )
}
