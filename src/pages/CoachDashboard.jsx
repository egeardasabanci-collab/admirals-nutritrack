import { useState } from 'react'
import { format, subDays, addDays, isToday } from 'date-fns'
import { tr } from 'date-fns/locale'
import { ChevronLeft, ChevronRight, UserPlus, Users, Calendar, X } from 'lucide-react'
import Navbar from '../components/shared/Navbar'
import AthleteMealRow from '../components/coach/AthleteMealRow'
import { useCoachAthletes } from '../hooks/useCoachAthletes'
import { useAuth } from '../hooks/useAuth'

export default function CoachDashboard() {
  const { profile } = useAuth()
  const { athletes, loading, addAthleteById, removeAthlete } = useCoachAthletes()
  const [selectedDate, setSelectedDate] = useState(new Date())
  const dateStr = format(selectedDate, 'yyyy-MM-dd')

  const [showAddModal, setShowAddModal] = useState(false)
  const [athleteId, setAthleteId] = useState('')
  const [addError, setAddError] = useState('')
  const [addLoading, setAddLoading] = useState(false)

  function prevDay() { setSelectedDate(d => subDays(d, 1)) }
  function nextDay() { setSelectedDate(d => addDays(d, 1)) }

  async function handleAddAthlete() {
    if (!athleteId.trim()) return
    setAddLoading(true)
    setAddError('')

    const { error } = await addAthleteById(athleteId.trim())
    if (error) {
      setAddError(error.message)
    } else {
      setAthleteId('')
      setShowAddModal(false)
    }
    setAddLoading(false)
  }

  return (
    <div className="page-layout">
      <Navbar />

      <main className="main-content">
        {/* Header */}
        <div className="animate-fade-in" style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h1 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 26,
                fontWeight: 700,
                color: 'var(--gray-900)',
                letterSpacing: '-0.02em',
              }}>
                Antrenör Paneli
              </h1>
              <p style={{ color: 'var(--gray-500)', fontSize: 14, marginTop: 4 }}>
                Sporcularınızın beslenme takibini anlık izleyin.
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className="live-dot" />
              <span style={{ fontSize: 12, color: 'var(--gray-500)' }}>Canlı</span>
              <button
                className="btn btn-primary"
                onClick={() => setShowAddModal(true)}
                style={{ fontSize: 13 }}
              >
                <UserPlus size={14} />
                Sporcu Ekle
              </button>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
          {[
            { label: 'Toplam Sporcu', value: athletes.length, icon: '👥', color: 'var(--blue-50)' },
          ].map(stat => (
            <div key={stat.label} className="card animate-fade-in" style={{
              padding: '14px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              minWidth: 160,
            }}>
              <div style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: stat.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
              }}>
                {stat.icon}
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, color: 'var(--gray-900)', letterSpacing: '-0.02em' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Date navigator */}
        <div className="card animate-fade-in" style={{
          padding: '12px 16px',
          marginBottom: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: 400,
        }}>
          <button className="btn btn-ghost" onClick={prevDay} style={{ padding: '6px 10px' }}>
            <ChevronLeft size={18} />
          </button>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--gray-900)' }}>
              {isToday(selectedDate) ? 'Bugün' : format(selectedDate, 'EEEE', { locale: tr })}
            </div>
            <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>
              {format(selectedDate, 'd MMMM yyyy', { locale: tr })}
            </div>
          </div>
          <button className="btn btn-ghost" onClick={nextDay} disabled={isToday(selectedDate)} style={{ padding: '6px 10px' }}>
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Athletes list */}
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}>
            <span className="spinner" />
          </div>
        ) : athletes.length === 0 ? (
          <div className="card empty-state animate-fade-in" style={{ padding: 60 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🏃</div>
            <p style={{ fontWeight: 600, color: 'var(--gray-600)', marginBottom: 6 }}>
              Henüz sporcu eklenmedi
            </p>
            <p style={{ fontSize: 13, marginBottom: 20 }}>
              Sporcularınızın ID'sini ekleyerek takibi başlatın.
            </p>
            <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
              <UserPlus size={14} />
              İlk Sporcu Ekle
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {athletes.map(athlete => (
              <div key={athlete.id} style={{ position: 'relative' }}>
                <AthleteMealRow athlete={athlete} selectedDate={dateStr} />
                <button
                  onClick={() => {
                    if (confirm(`${athlete.full_name} listeden kaldırılsın mı?`)) {
                      removeAthlete(athlete.relation_id)
                    }
                  }}
                  title="Listeden kaldır"
                  style={{
                    position: 'absolute',
                    top: 10,
                    right: 48,
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--gray-300)',
                    padding: '4px',
                    borderRadius: 4,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--red-500)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--gray-300)'}
                >
                  <X size={13} />
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Add Athlete Modal */}
      {showAddModal && (
        <div
          onClick={e => { if (e.target === e.currentTarget) setShowAddModal(false) }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 200,
            padding: 24,
          }}
        >
          <div className="card animate-fade-in" style={{ width: '100%', maxWidth: 440, padding: 28 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: 'var(--gray-900)' }}>
                Sporcu Ekle
              </h2>
              <button className="btn btn-ghost" onClick={() => setShowAddModal(false)} style={{ padding: '4px 8px' }}>
                <X size={18} />
              </button>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label className="label">Sporcu Kullanıcı ID'si</label>
              <input
                className="input"
                value={athleteId}
                onChange={e => { setAthleteId(e.target.value); setAddError('') }}
                placeholder="Sporcunun UUID ID'sini yapıştırın"
                autoFocus
              />
              <div style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 6 }}>
                💡 Sporcu Supabase profilindeki UUID'yi paylaşmalıdır.
              </div>
            </div>

            {addError && (
              <div style={{
                padding: '10px 12px',
                background: 'var(--red-50)',
                border: '1px solid #fca5a5',
                borderRadius: 8,
                fontSize: 13,
                color: 'var(--red-500)',
                marginBottom: 16,
              }}>
                {addError}
              </div>
            )}

            <div style={{ display: 'flex', gap: 10 }}>
              <button
                className="btn btn-primary"
                onClick={handleAddAthlete}
                disabled={addLoading || !athleteId.trim()}
                style={{ flex: 1, justifyContent: 'center' }}
              >
                {addLoading ? <span className="spinner" /> : <UserPlus size={14} />}
                {addLoading ? 'Ekleniyor...' : 'Ekle'}
              </button>
              <button className="btn btn-secondary" onClick={() => setShowAddModal(false)}>
                İptal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
