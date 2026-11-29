import { useEffect, useRef, useState } from 'react'

export default function Count({ to }) {
  const [n, setN] = useState(0); const r = useRef()
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; o.disconnect()
      const t0 = performance.now()
      const f = t => { const k = Math.min(1, (t - t0) / 1300); setN(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(f) }
      requestAnimationFrame(f)
    }); o.observe(r.current); return () => o.disconnect()
  }, [to])
  return <span ref={r}>{n}</span>
}
