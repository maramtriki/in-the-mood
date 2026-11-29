import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp, useCol } from '../context/store.jsx'
import { phoneOk } from '../utils/helpers.js'
import DeliveryFields from '../components/DeliveryFields.jsx'
import Icon from '../components/Icon.jsx'

export default function Auth({ mode }) {
  const { login, register } = useApp(); const nav = useNavigate(); const [govs] = useCol('gouvernorats')
  const [f, setF] = useState({ nom: '', email: '', password: '', tel: '', gouvernorat: '', ville: '', adresse: '' }); const [err, setErr] = useState('')
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const submit = async e => {
    e.preventDefault()
    if (mode === 'up' && !phoneOk(f.tel)) return setErr('Numéro de téléphone invalide (8 chiffres)')
    const r = mode === 'in' ? await login(f.email, f.password) : await register(f)
    r ? setErr(r) : nav('/profil')
  }
  return (
    <main className="authpage">
      <div className="adeco" aria-hidden="true"><span className="awm">{mode === 'in' ? 'Welcome back' : 'Join the mood'}</span><i className="acircle" />
        <Icon n="strawcone" className="a1" /><Icon n="cone" className="a2" /><Icon n="choco" className="a3" /><Icon n="heart" className="a4" /></div>
      <form className="panel auth" onSubmit={submit}>
      <span className="script">{mode === 'in' ? 'Welcome back' : 'Join the mood'}</span>
      <h1>{mode === 'in' ? 'Connexion' : 'Créer un compte'}</h1>
      {mode === 'up' && <input required placeholder="Nom complet" value={f.nom} onChange={set('nom')} />}
      <input required type="email" placeholder="E-mail" value={f.email} onChange={set('email')} />
      <input required type="password" placeholder="Mot de passe" value={f.password} onChange={set('password')} />
      {mode === 'up' && <DeliveryFields f={f} set={set} govs={govs} />}
      {err && <p className="err">{err}</p>}
      <button className="btn full">{mode === 'in' ? 'Se connecter' : 'Créer mon compte'}</button>
      <Link to={mode === 'in' ? '/inscription' : '/connexion'}>{mode === 'in' ? 'Pas encore de compte ? Inscris-toi' : 'Déjà inscrit ? Connecte-toi'}</Link>
    </form></main>
  )
}
