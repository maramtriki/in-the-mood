import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Home from './pages/Home.jsx'
import Glaces from './pages/Glaces.jsx'
import Box from './pages/Box.jsx'
import Quiz from './pages/Quiz.jsx'
import Auth from './pages/Auth.jsx'
import Profil from './pages/Profil.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import AddProduct from './pages/AddProduct.jsx'
import EditProduct from './pages/EditProduct.jsx'
import Soon from './pages/Soon.jsx'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} /><Route path="/glaces" element={<Glaces />} /><Route path="/box" element={<Box />} />
        <Route path="/glaces/nouveau" element={<ProtectedRoute admin><AddProduct /></ProtectedRoute>} />
        <Route path="/glaces/:id" element={<ProductDetails />} />
        <Route path="/glaces/:id/modifier" element={<ProtectedRoute admin><EditProduct /></ProtectedRoute>} />
        <Route path="/regime" element={<Glaces diet />} /><Route path="/quiz" element={<Quiz />} />
        <Route path="/connexion" element={<Auth mode="in" />} /><Route path="/inscription" element={<Auth mode="up" />} />
        <Route path="/profil" element={<Profil />} /><Route path="/dashboard" element={<Dashboard />} />
        <Route path="/ice-pop" element={<Soon />} />
        <Route path="*" element={<Soon />} />
      </Routes>
    </Layout>
  )
}
