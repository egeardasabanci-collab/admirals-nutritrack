import { useState } from 'react'
import { format, addDays, subDays, isToday } from 'date-fns'
import { tr } from 'date-fns/locale'
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react'
import Navbar from '../components/shared/Navbar'
import MealCard from '../components/athlete/MealCard'
import { useMeals } from '../hooks/useMeals'
import { useAuth } from '../hooks/useAuth'

export default function AthleteDashboard() {
  const { profile } = useAuth()
  const [selectedDate, setSelectedDate] = useState(new Date())
  const dateStr = format(selectedDate, 'yyyy-MM-dd')

  const { mealsByType, loading, addMeal, updateMeal, deleteMeal } = useMeals(dateStr)

  const completedCount = Object.values(mealsByType).filter(Boolean).length

  function prevDay() { setSelectedDate(d => subDays(d, 1)) }
  function nextDay() { setSelectedDate(d => addDays(d, 1)) }
  function goToday() { setSelectedDate(new Date()) }

  const dayLabel = isToday(selectedDate)
    ? 'Bugün'
    : format(selectedDate, 'EEEE', { locale: tr })

  return (
    <div className="page-layout">
      <Navbar />

      <main className="main-content" style={{ maxWidth: 680 }}>
        {/* Greeting */}
        <div className="animate-fade-in" style={{ marginBottom: 24 }}>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 26,
            fontWeight: 700,
            color: 'var(--gray-900)',
            letterSpacing: '-0.02em',
          }}>
            Merhaba, {profile?.full_name?.split(' ')[0]} 👋
          </h1>
          <p style={{ color: 'var(--gray-500)', fontSize: 14, marginTop: 4 }}>
            Günlük beslenme takibini buradan yapabilirsin.
          </p>
        </div>

        {/* Date navigator */}
        <div className="card animate-fade-in" style={{
          padding: '14px 16px',
          marginBottom: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <button className="btn btn-ghost" onClick={prevDay} style={{ padding: '6px 10px' }}>
            <ChevronLeft size={18} />
          </button>

          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 17,
              color: 'var(--gray-900)',
              letterSpacing: '-0.01em',
            }}>
              {dayLabel}
            </div>
            <div style={{ fontSize: 13, color: 'var(--gray-500)', marginTop: 1 }}>
              {format(selectedDate, 'd MMMM yyyy', { locale: tr })}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
            {!isToday(selectedDate) && (
              <button
                className="btn btn-ghost"
                onClick={goToday}
                style={{ padding: '6px 10px', fontSize: 12, color: 'var(--green-600)' }}
              >
                <Calendar size={14} />
                Bugün
              </button>
            )}
            <button
              className="btn btn-ghost"
              onClick={nextDay}
              disabled={isToday(selectedDate)}
              style={{ padding: '6px 10px' }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Progress */}
        <div className="card animate-fade-in" style={{
          padding: '14px 16px',
          marginBottom: 24,
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-600)' }}>
              Günlük İlerleme
            </span>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--green-600)' }}>
              {completedCount} / 3 öğün
            </span>
          </div>
          <div style={{
            height: 6,
            background: 'var(--gray-100)',
            borderRadius: 99,
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              width: `${(completedCount / 3) * 100}%`,
              background: completedCount === 3
                ? 'var(--green-500)'
                : 'var(--amber-400)',
              borderRadius: 99,
              transition: 'width 0.5s ease',
            }} />
          </div>
          {completedCount === 3 && (
            <div style={{
              marginTop: 8,
              fontSize: 12,
              color: 'var(--green-600)',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}>
              ✓ Tüm öğünler tamamlandı!
            </div>
          )}
        </div>

        {/* Meal cards */}
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
            <span className="spinner" />
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {['breakfast', 'lunch', 'dinner'].map(type => (
              <MealCard
                key={type}
                type={type}
                meal={mealsByType[type]}
                onAdd={({ mealType, description, photos }) =>
                  addMeal({ mealType, description, mealDate: dateStr, photos })
                }
                onUpdate={updateMeal}
                onDelete={deleteMeal}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
