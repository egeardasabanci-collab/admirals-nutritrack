import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './useAuth'

export function useCoachAthletes() {
  const { user } = useAuth()
  const [athletes, setAthletes] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchAthletes = useCallback(async () => {
    if (!user) return
    setLoading(true)

    const { data, error } = await supabase
      .from('coach_athletes')
      .select(`
        id,
        athlete_id,
        profiles!coach_athletes_athlete_id_fkey (
          id,
          full_name,
          avatar_url,
          created_at
        )
      `)
      .eq('coach_id', user.id)
      .order('created_at', { ascending: true })

    if (!error) {
      setAthletes(data?.map(ca => ({ ...ca.profiles, relation_id: ca.id })) ?? [])
    }
    setLoading(false)
  }, [user])

  useEffect(() => {
    fetchAthletes()
  }, [fetchAthletes])

  async function addAthlete(email) {
    // E-posta ile sporcu profilini bul
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id, full_name, role')
      .eq('role', 'athlete')
      .ilike('id', '%') // We need a way to find by email
      
    // Supabase auth e-postasına erişim için RPC fonksiyon kullanılabilir
    // Demo için: doğrudan athlete ID ile ekleme
    return { error: profileError }
  }

  async function addAthleteById(athleteId) {
    // Önce profili kontrol et
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id, full_name, role')
      .eq('id', athleteId)
      .eq('role', 'athlete')
      .single()

    if (profileError || !profile) {
      return { error: { message: 'Sporcu bulunamadı veya bu kullanıcı sporcu değil.' } }
    }

    const { data, error } = await supabase
      .from('coach_athletes')
      .insert({ coach_id: user.id, athlete_id: athleteId })
      .select()
      .single()

    if (!error) await fetchAthletes()
    return { data, error }
  }

  async function removeAthlete(relationId) {
    const { error } = await supabase
      .from('coach_athletes')
      .delete()
      .eq('id', relationId)
      .eq('coach_id', user.id)

    if (!error) await fetchAthletes()
    return { error }
  }

  return { athletes, loading, addAthleteById, removeAthlete, refetch: fetchAthletes }
}
