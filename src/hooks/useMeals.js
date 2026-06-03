import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './useAuth'

export function useMeals(targetDate) {
  const { user } = useAuth()
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchMeals = useCallback(async () => {
    if (!user) return
    setLoading(true)

    const { data, error } = await supabase
      .from('meals')
      .select(`*, meal_photos(*)`)
      .eq('athlete_id', user.id)
      .eq('meal_date', targetDate)
      .order('created_at', { ascending: true })

    if (!error) setMeals(data ?? [])
    setLoading(false)
  }, [user, targetDate])

  useEffect(() => {
    fetchMeals()

    // Realtime subscription — anlık güncelleme
    const channel = supabase
      .channel(`meals-athlete-${user?.id}-${targetDate}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'meals',
          filter: `athlete_id=eq.${user?.id}`,
        },
        () => fetchMeals()
      )
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [fetchMeals, user?.id, targetDate])

  async function addMeal({ mealType, description, mealDate, photos = [] }) {
    // Önce öğünü ekle
    const { data: meal, error: mealError } = await supabase
      .from('meals')
      .insert({
        athlete_id: user.id,
        meal_type: mealType,
        description,
        meal_date: mealDate,
      })
      .select()
      .single()

    if (mealError) return { error: mealError }

    // Fotoğrafları yükle
    for (const file of photos) {
      const ext = file.name.split('.').pop()
      const path = `${user.id}/${meal.id}/${Date.now()}.${ext}`

      const { error: uploadError } = await supabase.storage
        .from('meal-photos')
        .upload(path, file)

      if (!uploadError) {
        const { data: urlData } = supabase.storage
          .from('meal-photos')
          .getPublicUrl(path)

        await supabase.from('meal_photos').insert({
          meal_id: meal.id,
          storage_path: path,
          public_url: urlData.publicUrl,
        })
      }
    }

    await fetchMeals()
    return { data: meal, error: null }
  }

  async function updateMeal(mealId, { description }) {
    const { error } = await supabase
      .from('meals')
      .update({ description })
      .eq('id', mealId)
      .eq('athlete_id', user.id)

    if (!error) await fetchMeals()
    return { error }
  }

  async function deleteMeal(mealId) {
    const { error } = await supabase
      .from('meals')
      .delete()
      .eq('id', mealId)
      .eq('athlete_id', user.id)

    if (!error) await fetchMeals()
    return { error }
  }

  const mealsByType = {
    breakfast: meals.find(m => m.meal_type === 'breakfast') ?? null,
    lunch:     meals.find(m => m.meal_type === 'lunch')     ?? null,
    dinner:    meals.find(m => m.meal_type === 'dinner')    ?? null,
  }

  return { meals, mealsByType, loading, addMeal, updateMeal, deleteMeal, refetch: fetchMeals }
}

// Antrenör için sporcu öğünleri hook'u
export function useAthleteMeals(athleteId, targetDate) {
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchMeals = useCallback(async () => {
    if (!athleteId) return
    setLoading(true)

    const { data, error } = await supabase
      .from('meals')
      .select(`*, meal_photos(*)`)
      .eq('athlete_id', athleteId)
      .eq('meal_date', targetDate)
      .order('created_at', { ascending: true })

    if (!error) setMeals(data ?? [])
    setLoading(false)
  }, [athleteId, targetDate])

  useEffect(() => {
    fetchMeals()

    const channel = supabase
      .channel(`meals-coach-view-${athleteId}-${targetDate}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'meals',
          filter: `athlete_id=eq.${athleteId}`,
        },
        () => fetchMeals()
      )
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [fetchMeals, athleteId, targetDate])

  return { meals, loading, refetch: fetchMeals }
}
