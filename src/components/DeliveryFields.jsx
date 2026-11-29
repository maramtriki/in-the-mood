export default function DeliveryFields({ f, set, govs }) {
  return (
    <>
      <input required type="tel" placeholder="Téléphone (ex. 22 123 456)" value={f.tel} onChange={set('tel')} />
      <select required value={f.gouvernorat} onChange={set('gouvernorat')}>
        <option value="">Gouvernorat</option>{govs.map(g => <option key={g.id} value={g.nom}>{g.nom}</option>)}</select>
      <input required placeholder="Ville / délégation" value={f.ville} onChange={set('ville')} />
      <input required placeholder="Adresse de livraison" value={f.adresse} onChange={set('adresse')} />
    </>
  )
}
