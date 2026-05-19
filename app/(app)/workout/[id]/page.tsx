import { redirect, notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { WorkoutSession } from '@/components/workout/workout-session'

interface WorkoutDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function WorkoutDetailPage({ params }: WorkoutDetailPageProps) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const { data: workout } = await supabase
    .from('workouts')
    .select(`
      *,
      workout_plans!inner (
        user_id,
        name
      ),
      workout_exercises (
        *,
        exercises (*)
      )
    `)
    .eq('id', id)
    .eq('workout_plans.user_id', user.id)
    .single()

  if (!workout) {
    notFound()
  }

  // Ordenar exercícios pelo order_index
  const sortedExercises = workout.workout_exercises?.sort(
    (a: { order_index: number }, b: { order_index: number }) => a.order_index - b.order_index
  ) || []

  return (
    <WorkoutSession 
      workout={{
        ...workout,
        workout_exercises: sortedExercises,
        planName: workout.workout_plans.name,
      }}
      userId={user.id}
    />
  )
}
