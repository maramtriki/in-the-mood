import { dt } from '../context/store.jsx'

export default function OptionButton({ x, active, onClick }) {
  return (
    <button className={'tagbtn' + (active ? ' on' : '')} onClick={onClick} disabled={!x.disponible}>{x.nom}<small>{x.prix ? '+' + dt(x.prix) : 'inclus'}</small></button>
  )
}
