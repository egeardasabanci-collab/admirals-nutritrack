import { useMemo, useState } from 'react'
import { Check, Plus, Search, X } from 'lucide-react'
import { calculateFoodKcal, formatFoodEntry, searchFoods } from '../../lib/foodDatabase'

export default function FoodSearch({ onAddFood, disabled = false }) {
  const [query, setQuery] = useState('')
  const [selectedFood, setSelectedFood] = useState(null)
  const [amount, setAmount] = useState('')
  const [saving, setSaving] = useState(false)

  const results = useMemo(() => searchFoods(query), [query])
  const selectedKcal = selectedFood ? calculateFoodKcal(selectedFood, amount || selectedFood.servingAmount) : 0

  function openFoodModal(food) {
    setSelectedFood(food)
    setAmount(String(food.servingAmount))
  }

  async function handleAddFood() {
    if (!selectedFood) return
    setSaving(true)

    await onAddFood(formatFoodEntry({
      name: selectedFood.name,
      brand: selectedFood.brand,
      amount: amount || selectedFood.servingAmount,
      unit: selectedFood.unit,
      kcal: selectedKcal,
    }))

    setSaving(false)
    setSelectedFood(null)
    setQuery('')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ position: 'relative' }}>
        <Search
          size={16}
          style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }}
        />
        <input
          className="input"
          value={query}
          disabled={disabled}
          onChange={e => setQuery(e.target.value)}
          placeholder="Gıda ara: süt, yulaf, tavuk..."
          style={{ paddingLeft: 38 }}
        />
      </div>

      {results.length > 0 && (
        <div className="card" style={{ overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
          {results.map(food => (
            <button
              key={food.id}
              type="button"
              onClick={() => openFoodModal(food)}
              style={{
                width: '100%',
                border: 'none',
                borderBottom: '1px solid var(--gray-100)',
                background: '#fff',
                padding: '12px 14px',
                cursor: 'pointer',
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                gap: 10,
                textAlign: 'left',
              }}
            >
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--gray-900)' }}>{food.name}</div>
                <div style={{ fontSize: 12, color: 'var(--gray-500)', marginTop: 2 }}>
                  {food.brand} • {food.servingLabel}
                </div>
              </div>
              <div style={{ alignSelf: 'center', fontSize: 13, fontWeight: 800, color: 'var(--green-600)' }}>
                {food.kcal} kcal
              </div>
            </button>
          ))}
        </div>
      )}

      {query && results.length === 0 && (
        <div style={{ fontSize: 12, color: 'var(--gray-400)' }}>Sonuç bulunamadı.</div>
      )}

      {selectedFood && (
        <div
          onClick={e => {
            if (e.target === e.currentTarget) setSelectedFood(null)
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 300,
            background: 'rgba(17, 24, 39, 0.48)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div className="card animate-fade-in" style={{ width: '100%', maxWidth: 420, padding: 22 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 18 }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--gray-900)' }}>
                  {selectedFood.name}
                </h3>
                <p style={{ fontSize: 13, color: 'var(--gray-500)' }}>
                  {selectedFood.brand} • baz porsiyon: {selectedFood.servingLabel}
                </p>
              </div>
              <button className="btn btn-ghost" onClick={() => setSelectedFood(null)} style={{ padding: 6 }}>
                <X size={16} />
              </button>
            </div>

            <label className="label">Porsiyon miktarı</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px', gap: 8, marginBottom: 14 }}>
              <input
                className="input"
                type="number"
                min="0"
                step={selectedFood.unit === 'adet' ? '1' : '10'}
                value={amount}
                onChange={e => setAmount(e.target.value)}
              />
              <div className="input" style={{ display: 'flex', alignItems: 'center', background: 'var(--gray-50)' }}>
                {selectedFood.unit}
              </div>
            </div>

            <div style={{
              padding: 14,
              borderRadius: 12,
              background: 'var(--green-50)',
              color: 'var(--green-700)',
              fontSize: 14,
              fontWeight: 800,
              marginBottom: 16,
            }}>
              Tahmini toplam: {selectedKcal} kcal
            </div>

            <button
              className="btn btn-primary"
              onClick={handleAddFood}
              disabled={saving || disabled}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              {saving ? <span className="spinner" /> : <Plus size={16} />}
              Öğüne Ekle
            </button>

            {saving && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 10, fontSize: 12, color: 'var(--gray-400)' }}>
                <Check size={13} /> Kaydediliyor
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
