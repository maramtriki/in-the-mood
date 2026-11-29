import { useEffect } from 'react'
import { createPortal } from 'react-dom'

export default function Modal({ onClose, className = 'sheet', style, children }) {
  useEffect(() => {
    const k = e => e.key === 'Escape' && onClose()
    addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  return createPortal(<div className="modal" onClick={onClose}><div className={className} style={style} onClick={e => e.stopPropagation()}>{children}</div></div>, document.body)
}
