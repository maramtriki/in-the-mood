import { sum } from '../utils/helpers.js'

const NutritionSum = ({ t, l }) => l.length ? <p className="sline"><b>{t}</b> {sum(l, 'calories')} kcal · {sum(l, 'glucides')} g carbs · {sum(l, 'lipides')} g fat · {sum(l, 'proteines')} g prot.</p> : null

export default NutritionSum
