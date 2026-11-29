import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useApp } from '../context/store.jsx'
import Icon from './Icon.jsx'

export default function Navbar() {
  const { user, theme, setTheme, cart, setDrawer, favs } = useApp(); const [menu, setMenu] = useState(false); const loc = useLocation()
  useEffect(() => setMenu(false), [loc.pathname, loc.hash])
  return (
      <header className="nav">
        <Link to="/" className="logo" aria-label="In the Mood, accueil"><img src="/images/logo.webp" alt="In the Mood" /></Link>
        <button className="burger" onClick={() => setMenu(m => !m)} aria-label="Menu"><span className="bars"><i /><i /><i /></span></button>
        <nav className={menu ? 'open' : ''}>
          <NavLink to="/" end>Accueil</NavLink><NavLink to="/glaces">Parfums</NavLink><NavLink to="/box">Ma box</NavLink>
          <NavLink to="/regime">Régime</NavLink><NavLink to="/quiz">Quiz</NavLink><NavLink to="/ice-pop">Ice Pop</NavLink><Link to="/#contact">Contact</Link>
          {user?.role === 'admin' && <NavLink to="/dashboard">Admin</NavLink>}
        </nav>
        <div className="icons">
          <Link className="ib" to="/glaces?fav=1" aria-label="Favoris"><Icon n="heart" />{favs.length > 0 && <i>{favs.length}</i>}</Link>
          <button className="ib" onClick={() => setDrawer(true)} aria-label="Panier"><Icon n="cart" />{cart.length > 0 && <i>{cart.length}</i>}</button>
          <button className="ib" aria-label="Changer le thème" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}><Icon n={theme === 'dark' ? 'sun' : 'moon'} /></button>
          {user ? <NavLink className="pill" to="/profil">Salut {user.nom.split(' ')[0]}</NavLink> : <NavLink className="pill" to="/connexion">Connexion</NavLink>}
        </div>
      </header>
  )
}
