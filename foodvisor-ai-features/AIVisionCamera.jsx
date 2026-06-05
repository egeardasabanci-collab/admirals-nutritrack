import { useState } from 'react'
import { Camera, Check, ImageUp, Sparkles, X } from 'lucide-react'
import { analyzeFoodWithGemini, analyzeFoodWithOpenAI } from '../../lib/aiNutrition'
import { formatFoodEntry } from '../../lib/foodDatabase'

export default function AIVisionCamera({ onAddFood, disabled = false }) {
  const [provider, setProvider] = useState('gemini')
  const [previewUrl, setPreviewUrl] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleFileChange(e) {
    const file = e.target.files?.[0]
    if (!file) return

    setError('')
    setResult(null)
    setPreviewUrl(URL.createObjectURL(file))
    setLoading(true)

    try {
      const nextResult = provider === 'openai'
        ? await analyzeFoodWithOpenAI(file)
        : await analyzeFoodWithGemini(file)
      setResult(nextResult)
    } catch (err) {
      setError(err.message || 'Fotoğraf analizi başarısız oldu.')
    } finally {
      setLoading(false)
      e.target.value = ''
    }
  }

  async function handleConfirm() {
    if (!result) return
    setSaving(true)
    await onAddFood(formatFoodEntry(result))
    setSaving(false)
    setResult(null)
    setPreviewUrl('')
  }

  function reset() {
    setResult(null)
    setPreviewUrl('')
    setError('')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{
        display: 'flex',
        gap: 8,
        padding: 4,
        borderRadius: 12,
        background: 'var(--gray-100)',
      }}>
        {[
          { key: 'gemini', label: 'Gemini' },
          { key: 'openai', label: 'OpenAI' },
        ].map(item => (
          <button
            key={item.key}
            type="button"
            onClick={() => setProvider(item.key)}
            style={{
              flex: 1,
              border: 'none',
              borderRadius: 9,
              padding: '7px 10px',
              background: provider === item.key ? '#fff' : 'transparent',
              color: provider === item.key ? 'var(--gray-900)' : 'var(--gray-500)',
              fontWeight: 800,
              cursor: 'pointer',
              boxShadow: provider === item.key ? 'var(--shadow-sm)' : 'none',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <label
        className="btn btn-secondary"
        style={{
          justifyContent: 'center',
          border: '1.5px dashed var(--gray-300)',
          background: '#fff',
          cursor: disabled || loading ? 'not-allowed' : 'pointer',
        }}
      >
        {loading ? <span className="spinner" /> : <Camera size={16} />}
        {loading ? 'Analiz ediliyor...' : 'Fotoğraf Çek / Yükle'}
        <input
          type="file"
          accept="image/*"
          capture="environment"
          disabled={disabled || loading}
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
      </label>

      {error && (
        <div style={{
          padding: '10px 12px',
          borderRadius: 10,
          background: 'var(--red-50)',
          color: 'var(--red-500)',
          fontSize: 12,
        }}>
          {error}
        </div>
      )}

      {(previewUrl || result) && (
        <div className="card animate-fade-in" style={{ padding: 12 }}>
          <div style={{ display: 'flex', gap: 12 }}>
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Analiz edilen yemek"
                style={{ width: 86, height: 86, objectFit: 'cover', borderRadius: 12, border: '1px solid var(--gray-100)' }}
              />
            ) : (
              <div style={{
                width: 86,
                height: 86,
                borderRadius: 12,
                background: 'var(--gray-100)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--gray-400)',
              }}>
                <ImageUp size={22} />
              </div>
            )}

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <Sparkles size={14} color="var(--green-600)" />
                <span style={{ fontSize: 12, color: 'var(--gray-500)', fontWeight: 800 }}>
                  AI tahmini
                </span>
              </div>

              {loading ? (
                <p style={{ fontSize: 13, color: 'var(--gray-500)' }}>Yemek ve kalori tahmin ediliyor...</p>
              ) : result ? (
                <>
                  <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--gray-900)' }}>
                    {result.name}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--gray-500)', marginTop: 2 }}>
                    {result.amount} {result.unit} • {result.kcal} kcal
                  </div>
                  {result.notes && (
                    <div style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 4 }}>
                      {result.notes}
                    </div>
                  )}
                </>
              ) : null}
            </div>

            {!loading && (
              <button className="btn btn-ghost" onClick={reset} style={{ padding: 6, alignSelf: 'flex-start' }}>
                <X size={15} />
              </button>
            )}
          </div>

          {result && (
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <button
                className="btn btn-primary"
                onClick={handleConfirm}
                disabled={saving || disabled}
                style={{ flex: 1, justifyContent: 'center', fontSize: 13 }}
              >
                {saving ? <span className="spinner" /> : <Check size={15} />}
                Onayla ve Öğüne Ekle
              </button>
              <button className="btn btn-secondary" onClick={reset} disabled={saving} style={{ fontSize: 13 }}>
                Vazgeç
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
