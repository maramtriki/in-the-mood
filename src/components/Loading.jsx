// Message affiché pendant le chargement des données
export default function Loading({ text = 'Chargement…' }) {
  return <p className="sub" role="status">{text}</p>
}
