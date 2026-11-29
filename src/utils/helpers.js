export const short = p => p.description.split('.')[0]
export const sum = (l, k) => Math.round(l.reduce((s, x) => s + x[k], 0) * 10) / 10
export const phoneOk = v => { const d = v.replace(/\D/g, ''); return d.length === 8 || (d.length === 11 && d.startsWith('216')) }
