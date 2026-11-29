import { useCol } from '../../context/store.jsx'
import Count from './Count.jsx'
import Reveal from '../Reveal.jsx'

export default function Stats() {
  const [ps] = useCol('products'), [ts] = useCol('toppings'), [gs] = useCol('gouvernorats')
  const S = [[ps.length, 'parfums'], [ts.length, 'toppings'], [7, 'formats de box'], [gs.length, 'gouvernorats livrés']]
  return <Reveal className="stats">{S.map(([n, l]) => <div key={l}><b><Count to={n} />+</b><span>{l}</span></div>)}</Reveal>
}
