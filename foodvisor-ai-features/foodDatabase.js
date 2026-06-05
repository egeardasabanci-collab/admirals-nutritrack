const FOODS = [
  { id: 'sut-sutas-200', name: 'Süt', brand: 'Sütaş', servingLabel: '1 bardak', servingAmount: 200, unit: 'ml', kcal: 122 },
  { id: 'sut-birsah-200', name: 'Süt', brand: 'Birşah', servingLabel: '1 bardak', servingAmount: 200, unit: 'ml', kcal: 118 },
  { id: 'yulaf-100', name: 'Yulaf Ezmesi', brand: 'Eti Lifalif', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 370 },
  { id: 'yumurta-1', name: 'Yumurta', brand: 'Standart', servingLabel: '1 adet', servingAmount: 1, unit: 'adet', kcal: 78 },
  { id: 'tavuk-gogsu-100', name: 'Tavuk Göğsü', brand: 'Pişmiş', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 165 },
  { id: 'pirinc-100', name: 'Pirinç Pilavı', brand: 'Ev yapımı', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 130 },
  { id: 'muz-1', name: 'Muz', brand: 'Standart', servingLabel: '1 orta boy', servingAmount: 1, unit: 'adet', kcal: 105 },
  { id: 'ton-100', name: 'Ton Balığı', brand: 'Dardanel', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 132 },
  { id: 'makarna-100', name: 'Makarna', brand: 'Pişmiş', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 158 },
  { id: 'protein-bar-1', name: 'Protein Bar', brand: 'Züber', servingLabel: '1 bar', servingAmount: 1, unit: 'adet', kcal: 210 },
]

export function searchFoods(query) {
  const normalized = query.trim().toLocaleLowerCase('tr-TR')
  if (!normalized) return []

  return FOODS
    .filter(food => {
      const haystack = `${food.name} ${food.brand}`.toLocaleLowerCase('tr-TR')
      return haystack.includes(normalized)
    })
    .slice(0, 8)
}

export function calculateFoodKcal(food, amount) {
  const value = Number(amount)
  if (!Number.isFinite(value) || value <= 0) return food.kcal
  return Math.round((food.kcal / food.servingAmount) * value)
}

export function formatFoodEntry({ name, brand, amount, unit, kcal }) {
  const brandText = brand ? ` (${brand})` : ''
  return `• ${name}${brandText} - ${amount} ${unit} - ${kcal} kcal`
}
