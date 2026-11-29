import { useState } from 'react'

const CATS = ['Fruités', 'Chocolat', 'Gourmands', 'Doux', 'Protéinés']
const NUMS = ['prix', 'stock', 'calories', 'proteines', 'glucides', 'lipides']
export const BLANK = { nom: '', slug: '', description: '', categorie: 'Doux', prix: '16', taille: '1 L', stock: '10',
  image: '/images/flavors/vanille.webp', couleur: '#E8D9B5', calories: '200', proteines: '3', glucides: '25', lipides: '9' }

// Règles de validation : retourne un objet { champ: message }
function validate(f) {
  const e = {}
  if (!f.nom.trim()) e.nom = 'Le nom est obligatoire'
  if (f.description.trim().length < 10) e.description = 'Description trop courte (10 caractères minimum)'
  if (!f.image.trim()) e.image = 'L’image est obligatoire'
  if (!/^#[0-9a-fA-F]{6}$/.test(f.couleur)) e.couleur = 'Couleur invalide (ex. #E8D9B5)'
  for (const k of NUMS) {
    const v = f[k]
    if (v === '' || isNaN(Number(v))) e[k] = 'Nombre obligatoire'
    else if (Number(v) < 0) e[k] = 'Doit être positif'
  }
  if (!e.prix && Number(f.prix) <= 0) e.prix = 'Le prix doit être supérieur à 0'
  if (!e.calories && Number(f.calories) <= 0) e.calories = 'Les calories doivent être supérieures à 0'
  if (!e.stock && !Number.isInteger(Number(f.stock))) e.stock = 'Le stock doit être un entier'
  return e
}

function Field({ label, error, children }) {
  return <label>{label}{children}{error && <small className="err">{error}</small>}</label>
}

// Formulaire réutilisé pour l'ajout ET la modification
// props : initial (valeurs de départ), onSubmit (fonction du parent), submitLabel, onCancel
export default function ProductForm({ initial = BLANK, onSubmit, submitLabel, onCancel }) {
  // Les valeurs sont gardées en texte dans le formulaire (value + onChange = formulaire contrôlé)
  const [f, setF] = useState(() => Object.fromEntries(Object.keys(BLANK).map(k => [k, String(initial[k] ?? BLANK[k])])))
  const [touched, setTouched] = useState({})
  const [dispo, setDispo] = useState(initial.disponible ?? true)
  const errors = validate(f)
  const valid = Object.keys(errors).length === 0

  const set = k => e => setF({ ...f, [k]: e.target.value })
  const blur = k => () => setTouched({ ...touched, [k]: true })
  const err = k => touched[k] ? errors[k] : null
  const input = (k, type = 'text', extra = {}) =>
    <input type={type} value={f[k]} onChange={set(k)} onBlur={blur(k)} {...extra} />

  const submit = e => {
    e.preventDefault()
    if (!valid) return
    const data = { ...initial, ...f, disponible: dispo && Number(f.stock) > 0 }
    for (const k of NUMS) data[k] = Number(f[k])
    data.nom = f.nom.trim()
    data.slug = (f.slug.trim() || f.nom).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    onSubmit(data)
  }

  return (
    <form className="fgrid" onSubmit={submit} noValidate>
      <Field label="Nom" error={err('nom')}>{input('nom')}</Field>
      <Field label="Catégorie">
        <select value={f.categorie} onChange={set('categorie')}>{CATS.map(c => <option key={c}>{c}</option>)}</select></Field>
      <Field label="Prix (DT / L)" error={err('prix')}>{input('prix', 'number', { step: 'any' })}</Field>
      <Field label="Stock" error={err('stock')}>{input('stock', 'number')}</Field>
      <Field label="Image" error={err('image')}>{input('image')}</Field>
      <Field label="Couleur" error={err('couleur')}>{input('couleur')}</Field>
      <Field label="Slug (optionnel)">{input('slug')}</Field>
      <label className="chk"><input type="checkbox" checked={dispo} onChange={e => setDispo(e.target.checked)} /> disponible</label>
      <Field label="Description" error={err('description')}>
        <textarea rows={3} value={f.description} onChange={set('description')} onBlur={blur('description')} /></Field>
      <Field label="Calories" error={err('calories')}>{input('calories', 'number', { step: 'any' })}</Field>
      <Field label="Protéines (g)" error={err('proteines')}>{input('proteines', 'number', { step: 'any' })}</Field>
      <Field label="Glucides (g)" error={err('glucides')}>{input('glucides', 'number', { step: 'any' })}</Field>
      <Field label="Lipides (g)" error={err('lipides')}>{input('lipides', 'number', { step: 'any' })}</Field>
      <div className="row">
        <button className="btn" disabled={!valid}>{submitLabel}</button>
        <button type="button" className="btn ghost" onClick={onCancel}>Annuler</button>
      </div>
    </form>
  )
}
