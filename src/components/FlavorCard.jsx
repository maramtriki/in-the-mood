import { dt, useApp } from '../context/store.jsx'
import { short } from '../utils/helpers.js'
import Icon from './Icon.jsx'
import Img from './Img.jsx'

export default function FlavorCard({ p, i = 0, onOpen }) {
  const { favs, toggleFav } = useApp()
  const fav = favs.includes(p.id)
  return (
    <article className="fcard" style={{ '--i': i % 12, '--c': p.couleur }} tabIndex={0} onClick={() => onOpen(p)} onKeyDown={e => e.key === 'Enter' && onOpen(p)}>
      <button className={'heart' + (fav ? ' on' : '')} aria-label="Favori" onClick={e => { e.stopPropagation(); toggleFav(p.id) }}><Icon n="heart" /></button>
      <div className="fph"><Img p={p} />
        <div className="ov"><b>{p.nom}</b><p>{short(p)}</p>
          <dl><div><dt>Calories</dt><dd>{p.calories}</dd></div><div><dt>Protéines</dt><dd>{p.proteines} g</dd></div>
            <div><dt>Carbs</dt><dd>{p.glucides} g</dd></div><div><dt>Fat</dt><dd>{p.lipides} g</dd></div></dl>
          <small>Clique pour choisir</small></div>
        {!p.disponible && <b className="tag">Épuisé</b>}</div>
      <div className="fb"><h3>{p.nom}</h3><span className="pr">{dt(p.prix)} / L</span></div>
    </article>
  )
}
