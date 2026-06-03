import { useState } from 'react'
import { ChevronDown, ChevronUp, Camera } from 'lucide-react'
import { useAthleteMeals } from '../../hooks/useMeals'
import { supabase } from '../../lib/supabase'
import { format } from 'date-fns'
import { tr } from 'date-fns/locale'

const MEAL_CONFIG = {
  breakfast: { label: 'Sabah', emoji: '🌅', badge: 'badge-amber' },
  lunch:     { label: 'Öğle',  emoji: '☀️', badge: 'badge-green' },
  dinner:    { label: 'Akşam', emoji: '🌙', badge: 'badge-blue' },
}

function getMealPhotoUrl(photo) {
  if (!photo?.storage_path) return photo?.public_url ?? ''

  const { data } = supabase.storage
    .from('meal-photos')
    .getPublicUrl(photo.storage_path)

  return data.publicUrl
}

export default function AthleteMealRow({ athlete, selectedDate }) {
  const { meals, loading } = useAthleteMeals(athlete.id, selectedDate)
  const [expanded, setExpanded] = useState(false)

  const completedCount = meals.length
  const allDone = completedCount === 3

  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      {/* Header row */}
      <button
        onClick={() => setExpanded(!expanded)}
        style={{
          width: '100%',
          padding: '14px 16px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          textAlign: 'left',
        }}
      >
        {/* Avatar */}
        <div style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          background: 'var(--green-100)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 16,
          fontWeight: 700,
          color: 'var(--green-700)',
          flexShrink: 0,
        }}>
          {athlete.full_name?.[0]?.toUpperCase() ?? '?'}
        </div>

        {/* Name */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--gray-900)' }}>
            {athlete.full_name}
          </div>
          {!loading && (
            <div style={{ fontSize: 12, color: 'var(--gray-500)', marginTop: 1 }}>
              {completedCount === 0
                ? 'Henüz öğün girilmedi'
                : `${completedCount}/3 öğün girildi`
              }
            </div>
          )}
        </div>

        {/* Progress pills */}
        {!loading && (
          <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
            {['breakfast', 'lunch', 'dinner'].map(type => {
              const has = meals.some(m => m.meal_type === type)
              const cfg = MEAL_CONFIG[type]
              return (
                <div
                  key={type}
                  title={cfg.label}
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 6,
                    background: has ? 'var(--green-100)' : 'var(--gray-100)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                    opacity: has ? 1 : 0.35,
                  }}
                >
                  {cfg.emoji}
                </div>
              )
            })}
          </div>
        )}

        {/* Live dot if any meal today */}
        {completedCount > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div className="live-dot" />
          </div>
        )}

        {expanded ? <ChevronUp size={16} color="var(--gray-400)" /> : <ChevronDown size={16} color="var(--gray-400)" />}
      </button>

      {/* Expanded meal details */}
      {expanded && (
        <div style={{
          borderTop: '1px solid var(--gray-100)',
          padding: '12px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}>
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: 16 }}>
              <span className="spinner" />
            </div>
          ) : meals.length === 0 ? (
            <div className="empty-state" style={{ padding: '20px 0' }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>🍽️</div>
              <p style={{ fontSize: 13 }}>Bu tarih için henüz öğün girilmedi.</p>
            </div>
          ) : (
            meals.map(meal => {
              const cfg = MEAL_CONFIG[meal.meal_type]
              return (
                <div
                  key={meal.id}
                  className="animate-slide-in"
                  style={{
                    padding: '12px 14px',
                    background: 'var(--gray-50)',
                    borderRadius: 10,
                    border: '1px solid var(--gray-100)',
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 8,
                  }}>
                    <span>{cfg.emoji}</span>
                    <span className={`badge ${cfg.badge}`}>{cfg.label}</span>
                    <span style={{ fontSize: 11, color: 'var(--gray-400)', marginLeft: 'auto' }}>
                      {format(new Date(meal.created_at), 'HH:mm', { locale: tr })}
                    </span>
                  </div>

                  <p style={{
                    fontSize: 13,
                    color: 'var(--gray-700)',
                    lineHeight: 1.6,
                    whiteSpace: 'pre-wrap',
                  }}>
                    {meal.description}
                  </p>

                  {/* Photos */}
                  {meal.meal_photos?.length > 0 && (
                    <div style={{ marginTop: 10, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {meal.meal_photos.map(photo => {
                        const photoUrl = getMealPhotoUrl(photo)

                        return (
                          <img
                            key={photo.id}
                            src={photoUrl}
                            alt="Öğün fotoğrafı"
                            onClick={() => window.open(photoUrl, '_blank', 'noopener,noreferrer')}
                            style={{
                              width: 78,
                              height: 78,
                              objectFit: 'cover',
                              borderRadius: 10,
                              border: '1px solid var(--gray-200)',
                              boxShadow: 'var(--shadow-sm)',
                              cursor: 'zoom-in',
                            }}
                          />
                        )
                      })}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4,
                        fontSize: 11,
                        color: 'var(--gray-400)',
                      }}>
                        <Camera size={11} />
                        {meal.meal_photos.length} fotoğraf
                      </div>
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>
      )}
    </div>
  )
}
