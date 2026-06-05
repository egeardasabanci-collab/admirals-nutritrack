import { useState } from 'react'
import { Edit3, Trash2, Camera, Check, X, Plus, ChevronDown, ChevronUp } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import FoodSearch from '../food/FoodSearch'
import AIVisionCamera from '../food/AIVisionCamera'
import { MEAL_CONFIG } from '../../lib/mealTypes'

function getMealPhotoUrl(photo) {
  if (!photo?.storage_path) return photo?.public_url ?? ''

  const { data } = supabase.storage
    .from('meal-photos')
    .getPublicUrl(photo.storage_path)

  return data.publicUrl
}

export default function MealCard({ type, meal, onAdd, onUpdate, onDelete }) {
  const config = MEAL_CONFIG[type]
  const [mode, setMode] = useState('view') // 'view' | 'add' | 'edit'
  const [text, setText] = useState('')
  const [photos, setPhotos] = useState([]) // ✨ BÜTÜN FOTOĞRAFLAR BURADA BİRİKECEK
  const [loading, setLoading] = useState(false)
  const [showPhotos, setShowPhotos] = useState(false)

  async function handleSave() {
    if (!text.trim()) return
    setLoading(true)

    // ✨ SUPABASE'E TOPLU FOTOĞRAF GÖNDERİMİ BURADA YAPILIYOR
    if (mode === 'add') {
      await onAdd({ mealType: type, description: text.trim(), photos }) 
    } else {
      await onUpdate(meal.id, { description: text.trim(), photos })
    }

    setText('')
    setPhotos([]) // Kayıttan sonra sepeti temizle
    setMode('view')
    setLoading(false)
  }

  // ✨ OTOMATİK KAYDETME KALKTI: Sadece metni ve fotoğrafı sepete ekliyor
  function handleAddFoodEntry(entry, scannedFile) {
    setText(prev => prev ? `${prev}\n${entry}` : entry)
    
    if (scannedFile) {
      setPhotos(prev => [...prev, scannedFile])
    }
  }

  function handleEdit() {
    setText(meal.description)
    setPhotos([])
    setMode('edit')
  }

  function handleCancel() {
    setText('')
    setPhotos([])
    setMode('view')
  }

  async function handleDelete() {
    if (!confirm('Bu öğünü silmek istiyor musunuz?')) return
    setLoading(true)
    await onDelete(meal.id)
    setLoading(false)
  }

  const isEmpty = !meal

  return (
    <div
      className="card animate-fade-in"
      style={{
        overflow: 'hidden',
        borderLeft: `3px solid ${config.border}`,
      }}
    >
      {/* Header */}
      <div style={{
        background: config.color,
        padding: '14px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 22 }}>{config.emoji}</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--gray-800)' }}>
              {config.label}
            </div>
            {meal && (
              <div style={{ fontSize: 11, color: 'var(--gray-500)', marginTop: 1 }}>
                {new Date(meal.created_at).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
              </div>
            )}
          </div>
        </div>

        {meal && mode === 'view' && (
          <div style={{ display: 'flex', gap: 4 }}>
            <button className="btn btn-ghost" onClick={handleEdit} style={{ padding: '4px 8px' }}>
              <Edit3 size={14} />
            </button>
            <button
              className="btn btn-ghost"
              onClick={handleDelete}
              disabled={loading}
              style={{ padding: '4px 8px', color: 'var(--red-500)' }}
            >
              <Trash2 size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: 16 }}>
        {/* Empty state */}
        {isEmpty && mode === 'view' && (
          <div style={{ textAlign: 'center', padding: '16px 0' }}>
            <div style={{ color: 'var(--gray-400)', fontSize: 13, marginBottom: 12 }}>
              Henüz öğün girilmedi
            </div>
            <button
              className="btn btn-primary"
              onClick={() => setMode('add')}
              style={{ fontSize: 13, padding: '8px 16px' }}
            >
              <Plus size={14} />
              Öğün Ekle
            </button>
          </div>
        )}

        {/* View mode — existing meal */}
        {meal && mode === 'view' && (
          <div>
            <p style={{ fontSize: 14, color: 'var(--gray-700)', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
              {meal.description}
            </p>

            {/* Photos */}
            {meal.meal_photos?.length > 0 && (
              <div style={{ marginTop: 12 }}>
                <button
                  className="btn btn-ghost"
                  onClick={() => setShowPhotos(!showPhotos)}
                  style={{ fontSize: 12, padding: '4px 8px', color: 'var(--gray-500)' }}
                >
                  <Camera size={12} />
                  {meal.meal_photos.length} fotoğraf
                  {showPhotos ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                </button>

                {showPhotos && (
                  <div style={{
                    display: 'flex',
                    gap: 8,
                    marginTop: 8,
                    flexWrap: 'wrap',
                  }}>
                    {meal.meal_photos.map(photo => {
                      const photoUrl = getMealPhotoUrl(photo)

                      return (
                        <img
                          key={photo.id}
                          src={photoUrl}
                          alt="Öğün fotoğrafı"
                          onClick={() => window.open(photoUrl, '_blank', 'noopener,noreferrer')}
                          style={{
                            width: 96,
                            height: 96,
                            objectFit: 'cover',
                            borderRadius: 10,
                            border: '1px solid var(--gray-200)',
                            boxShadow: 'var(--shadow-sm)',
                            cursor: 'zoom-in',
                          }}
                        />
                      )
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Add / Edit mode */}
        {(mode === 'add' || mode === 'edit') && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr)',
              gap: 12,
              padding: 12,
              borderRadius: 14,
              background: 'var(--gray-50)',
              border: '1px solid var(--gray-100)',
            }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--gray-800)', marginBottom: 8 }}>
                  Gıda veritabanından ekle
                </div>
                <FoodSearch onAddFood={handleAddFoodEntry} disabled={loading} />
              </div>

              <div style={{ height: 1, background: 'var(--gray-100)' }} />

              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--gray-800)', marginBottom: 8 }}>
                  Fotoğraftan kalori tahmini
                </div>
                <AIVisionCamera onAddFood={handleAddFoodEntry} disabled={loading} />
              </div>
            </div>

            <textarea
              className="input"
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder={`Örn: 2 yumurta, 1 dilim tam buğday ekmeği, beyaz peynir, 1 bardak süt`}
              rows={3}
              autoFocus
            />

            {/* Actions */}
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                className="btn btn-primary"
                onClick={handleSave}
                disabled={loading || !text.trim()}
                style={{ flex: 1, justifyContent: 'center', fontSize: 13 }}
              >
                {loading ? <span className="spinner" /> : <Check size={14} />}
                {loading ? 'Kaydediliyor...' : 'Kaydet'}
              </button>
              <button
                className="btn btn-secondary"
                onClick={handleCancel}
                disabled={loading}
                style={{ fontSize: 13 }}
              >
                <X size={14} />
                İptal
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}