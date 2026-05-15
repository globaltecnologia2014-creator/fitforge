import { createClient } from '@/lib/supabase/server'
import { ProfileHeader } from '@/components/profile/profile-header'
import { ProfileStats } from '@/components/profile/profile-stats'
import { ProfileSettings } from '@/components/profile/profile-settings'

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user!.id)
    .single()

  // Estatísticas totais
  const { data: allSessions } = await supabase
    .from('workout_sessions')
    .select('duration_minutes, calories_burned')
    .eq('user_id', user!.id)
    .not('completed_at', 'is', null)

  const totalWorkouts = allSessions?.length || 0
  const totalMinutes = allSessions?.reduce((acc, s) => acc + (s.duration_minutes || 0), 0) || 0
  const totalCalories = allSessions?.reduce((acc, s) => acc + (s.calories_burned || 0), 0) || 0

  // Calcular streak (dias consecutivos)
  const { data: recentSessions } = await supabase
    .from('workout_sessions')
    .select('created_at')
    .eq('user_id', user!.id)
    .not('completed_at', 'is', null)
    .order('created_at', { ascending: false })
    .limit(30)

  const streak = calculateStreak(recentSessions?.map(s => s.created_at) || [])

  return (
    <div className="min-h-screen pb-8">
      <ProfileHeader 
        profile={profile}
      />

      <div className="px-4 space-y-6">
        <ProfileStats 
          totalWorkouts={totalWorkouts}
          totalMinutes={totalMinutes}
          totalCalories={totalCalories}
          streak={streak}
        />

        <ProfileSettings userId={user!.id} profile={profile} />
      </div>
    </div>
  )
}

function calculateStreak(dates: string[]): number {
  if (dates.length === 0) return 0

  const uniqueDays = new Set(
    dates.map(d => new Date(d).toDateString())
  )
  
  const sortedDays = Array.from(uniqueDays)
    .map(d => new Date(d))
    .sort((a, b) => b.getTime() - a.getTime())

  let streak = 0
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  for (let i = 0; i < sortedDays.length; i++) {
    const expectedDate = new Date(today)
    expectedDate.setDate(today.getDate() - i)
    expectedDate.setHours(0, 0, 0, 0)

    const currentDate = new Date(sortedDays[i])
    currentDate.setHours(0, 0, 0, 0)

    if (currentDate.getTime() === expectedDate.getTime()) {
      streak++
    } else if (i === 0 && currentDate.getTime() === new Date(today.getTime() - 86400000).getTime()) {
      // Permitir começar streak de ontem
      streak++
    } else {
      break
    }
  }

  return streak
}
