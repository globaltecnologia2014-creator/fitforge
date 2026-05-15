import { createClient } from '@/lib/supabase/server'
import { HomeHeader } from '@/components/home/home-header'
import { TodayWorkout } from '@/components/home/today-workout'
import { WeeklyProgress } from '@/components/home/weekly-progress'
import { QuickStats } from '@/components/home/quick-stats'

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user!.id)
    .single()

  // Buscar o plano ativo e treino do dia
  const { data: activePlan } = await supabase
    .from('workout_plans')
    .select(`
      *,
      workouts (
        *,
        workout_exercises (
          *,
          exercises (*)
        )
      )
    `)
    .eq('user_id', user!.id)
    .eq('is_active', true)
    .single()

  // Buscar sessões de treino da semana
  const weekStart = new Date()
  weekStart.setDate(weekStart.getDate() - weekStart.getDay())
  weekStart.setHours(0, 0, 0, 0)

  const { data: weekSessions } = await supabase
    .from('workout_sessions')
    .select('*')
    .eq('user_id', user!.id)
    .gte('created_at', weekStart.toISOString())
    .not('completed_at', 'is', null)

  // Encontrar o treino de hoje
  const today = new Date().getDay()
  const todayWorkout = activePlan?.workouts?.find(
    (w: { day_of_week: number }) => w.day_of_week === today
  )

  return (
    <div className="flex flex-col min-h-screen">
      <HomeHeader 
        userName={profile?.name || 'Atleta'} 
        avatarUrl={profile?.avatar_url} 
      />
      
      <main className="flex-1 px-4 py-6 space-y-6">
        <TodayWorkout 
          workout={todayWorkout}
          planName={activePlan?.name}
        />
        
        <QuickStats 
          totalWorkouts={weekSessions?.length || 0}
          totalMinutes={weekSessions?.reduce((acc, s) => acc + (s.duration_minutes || 0), 0) || 0}
          totalCalories={weekSessions?.reduce((acc, s) => acc + (s.calories_burned || 0), 0) || 0}
        />

        <WeeklyProgress 
          sessions={weekSessions || []}
          workouts={activePlan?.workouts || []}
        />
      </main>
    </div>
  )
}
