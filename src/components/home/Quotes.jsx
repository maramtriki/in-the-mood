import { useEffect, useState } from 'react'
import { useCol } from '../../context/store.jsx'

export default function Quotes() {
  const [q] = useCol('quotes'); const [i, setI] = useState(0)
  useEffect(() => { if (!q.length) return; const t = setInterval(() => setI(x => (x + 1) % q.length), 4500); return () => clearInterval(t) }, [q.length])
  if (!q.length) return null
  return (
    <section className="quote"><img src="/images/mood/illustration.webp" alt="" aria-hidden="true" />
      <blockquote key={i}>“{q[i].texte}”</blockquote>
      <div className="dots">{q.map((_, k) => <button key={k} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Citation ${k + 1}`} />)}</div></section>
  )
}
