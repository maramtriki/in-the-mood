import { useEffect, useRef, useState } from 'react'

export default function Reveal({ children, as: T = 'div', className = '', delay = 0 }) {
  const r = useRef(); const [v, setV] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); o.disconnect() } }, { threshold: 0.12 })
    o.observe(r.current); return () => o.disconnect()
  }, [])
  return <T ref={r} className={`rv ${v ? 'in' : ''} ${className}`} style={{ '--d': delay + 's' }}>{children}</T>
}
