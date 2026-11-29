import { useEffect, useRef } from 'react'

export default function Curved() {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current; if (!el) return
    let raf = 0
    const upd = () => {
      raf = 0
      const h = document.documentElement, max = h.scrollHeight - h.clientHeight
      if (max <= 0) return
      const y = window.scrollY || h.scrollTop || document.body.scrollTop
      el.setAttribute('startOffset', 1100 - 40 * (y / max * 100))
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(upd) }
    upd(); const t = setTimeout(upd, 800)
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); clearTimeout(t); cancelAnimationFrame(raf) }
  }, [])
  const t = 'Enjoy ice cream, enjoy life • '.repeat(5)
  return (
    <section className="curve">
      <svg viewBox="0 0 1600 400" aria-label="Enjoy ice cream, enjoy life">
        <path id="curve" d="M -100 300 Q 800 -100 1700 300" fill="none" />
        <text><textPath ref={ref} href="#curve" startOffset="1100">{t}</textPath></text>
      </svg>
    </section>
  )
}
