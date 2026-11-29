import { useApp } from '../context/store.jsx'
import Drawer from './Drawer.jsx'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx'
import ScrollToTop from './ScrollToTop.jsx'

// Structure commune de toutes les pages : en-tête, contenu (children), pied de page, panier, notification
export default function Layout({ children }) {
  const { toast } = useApp()
  return (
    <>
      <Navbar />
      <ScrollToTop />
      {children}
      <Footer />
      <Drawer />
      <div className={'toast' + (toast ? ' show' : '')} role="status">{toast}</div>
    </>
  )
}
