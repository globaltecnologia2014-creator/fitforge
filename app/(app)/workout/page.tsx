import { createClient } from '@/lib/supabase/server'
import { WorkoutList } from '@/components/workout/workout-list'

export default async function WorkoutPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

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

  // Buscar sessões completadas para cada treino
  const { data: sessions } = await supabase
    .from('workout_sessions')
    .select('workout_id, completed_at')
    .eq('user_id', user!.id)
    .not('completed_at', 'is', null)

  return (
    <div className="min-h-screen">
      <header className="px-4 pt-12 pb-6">
        <h1 className="text-2xl font-bold">Seus Treinos</h1>
        {activePlan && (
          <p className="text-muted-foreground mt-1">{activePlan.name}</p>
        )}
      </header>

      <WorkoutList 
        workouts={activePlan?.workouts || []}
        sessions={sessions || []}
      />
    </div>
  )
}
