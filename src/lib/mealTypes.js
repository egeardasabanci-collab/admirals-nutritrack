export const MEAL_TYPES = [
  {
    key: 'breakfast',
    label: 'Kahvaltı',
    shortLabel: 'Kahvaltı',
    emoji: '🌅',
    color: 'var(--amber-50)',
    border: '#fcd34d',
    badge: 'badge-amber',
  },
  {
    key: 'lunch',
    label: 'Öğle Yemeği',
    shortLabel: 'Öğle',
    emoji: '☀️',
    color: 'var(--green-50)',
    border: 'var(--green-400)',
    badge: 'badge-green',
  },
  {
    key: 'dinner',
    label: 'Akşam Yemeği',
    shortLabel: 'Akşam',
    emoji: '🌙',
    color: 'var(--blue-50)',
    border: '#93c5fd',
    badge: 'badge-blue',
  },
  {
    key: 'fourth_meal',
    label: '4. Öğün',
    shortLabel: '4. Öğün',
    emoji: '🏈',
    color: 'var(--gray-50)',
    border: 'var(--gray-300)',
    badge: 'badge-gray',
  },
  {
    key: 'snacks',
    label: 'Atıştırmalıklar',
    shortLabel: 'Atıştırma',
    emoji: '🍎',
    color: 'var(--green-50)',
    border: 'var(--green-400)',
    badge: 'badge-green',
  },
]

export const MEAL_TYPE_KEYS = MEAL_TYPES.map(meal => meal.key)

export const MEAL_CONFIG = MEAL_TYPES.reduce((acc, meal) => {
  acc[meal.key] = meal
  return acc
}, {})
