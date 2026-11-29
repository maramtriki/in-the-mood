export const T = (k, t = 'text', o) => ({ k, t, o })
const NUT = [T('calories', 'number'), T('proteines', 'number'), T('glucides', 'number'), T('lipides', 'number')]
const CATS = ['Fruités', 'Chocolat', 'Gourmands', 'Doux', 'Protéinés']
export const TABS = {
  Parfums: { col: 'products', blank: { nom: '', slug: '', description: '', categorie: 'Doux', prix: 16, taille: '1 L', stock: 10, disponible: true, image: '/images/flavors/vanille.webp', couleur: '#E8D9B5', calories: 200, proteines: 3, glucides: 25, lipides: 9 },
    fields: [T('nom'), T('categorie', 'select', CATS), T('prix', 'number'), T('stock', 'number'), T('disponible', 'bool'), T('image'), T('couleur'), T('slug'), T('description', 'area'), ...NUT] },
  Toppings: { col: 'toppings', blank: { nom: '', prix: 1, calories: 0, proteines: 0, glucides: 0, lipides: 0, allergenes: '', disponible: true },
    fields: [T('nom'), T('prix', 'number'), T('disponible', 'bool'), T('allergenes'), ...NUT] },
  Contenants: { col: 'containers', blank: { nom: '', groupe: 'Cornets', prix: 0, calories: 0, proteines: 0, glucides: 0, lipides: 0, allergenes: '', disponible: true },
    fields: [T('nom'), T('groupe', 'select', ['Cornets', 'Autres contenants']), T('prix', 'number'), T('disponible', 'bool'), T('allergenes'), ...NUT] },
  Gouvernorats: { col: 'gouvernorats', blank: { nom: '', frais: 8 }, fields: [T('nom'), T('frais', 'number')] },
  Avis: { col: 'reviews', blank: { nom: '', ville: '', note: 5, texte: '' }, fields: [T('nom'), T('ville'), T('note', 'number'), T('texte', 'area')] },
  Citations: { col: 'quotes', blank: { texte: '' }, fields: [T('texte', 'area')] },
  Attente: { col: 'waitlist', blank: { email: '' }, fields: [T('email')] },
  Offres: { col: 'offers', blank: { badge: '', titre: '', texte: '' }, fields: [T('badge'), T('titre'), T('texte', 'area')] },
}
