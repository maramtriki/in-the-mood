export default function FormField({ x, v, set }) {
  if (x.t === 'bool') return <label className="chk"><input type="checkbox" checked={!!v} onChange={e => set(e.target.checked)} /> {x.k}</label>
  return (
    <label>{x.k}
      {x.t === 'select' ? <select value={v ?? ''} onChange={e => set(e.target.value)}>{x.o.map(o => <option key={o}>{o}</option>)}</select>
        : x.t === 'area' ? <textarea rows={3} value={v ?? ''} onChange={e => set(e.target.value)} />
        : <input type={x.t === 'number' ? 'number' : 'text'} step="any" value={v ?? ''} onChange={e => set(x.t === 'number' ? +e.target.value : e.target.value)} />}
    </label>
  )
}
