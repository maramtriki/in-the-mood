import { Navigate } from 'react-router-dom'
import { useApp } from '../context/store.jsx'

// Si l'utilisateur n'est pas connecté (ou pas admin), on le redirige vers /connexion
export default function ProtectedRoute({ children, admin = false }) {
  const { user } = useApp()
  if (!user || (admin && user.role !== 'admin')) return <Navigate to="/connexion" replace />
  return children
}
