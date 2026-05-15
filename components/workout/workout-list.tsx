'use client'

import Link from 'next/link'
import { Clock, Dumbbell, ChevronRight } from 'lucide-react'

interface WorkoutListProps {
  workouts: Array<{
    id: string
    name: string
    day_of_week: number
    estimated_duration: number
    workout_exercises: Array<{
      id: string
      exercises: {
        muscle_group: string
      }
    }>
  }>
  sessions: Array<{
    workout_id: string
    completed_at: string
  }>
}

const dayNames = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']

export function WorkoutList({ workouts, sessions }: WorkoutListProps) {
  const today = new Date().getDay()
  
  // Ordenar treinos pelo dia da semana, começando por hoje
  const sortedWorkouts = [...workouts].sort((a, b) => {
    const aDay = (a.day_of_week - today + 7) % 7
    const bDay = (b.day_of_week - today + 7) % 7
    return aDay - bDay
  })

  const getLastCompleted = (workoutId: string) => {
    const workoutSessions = sessions
      .filter(s => s.workout_id === workoutId)
      .sort((a, b) => new Date(b.completed_at).getTime() - new Date(a.completed_at).getTime())
    
    if (workoutSessions.length === 0) return null
    
    const lastDate = new Date(workoutSessions[0].completed_at)
    const diffDays = Math.floor((Date.now() - lastDate.getTime()) / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0) return 'Hoje'
    if (diffDays === 1) return 'Ontem'
    if (diffDays < 7) return `${diffDays} dias atrás`
    return `${Math.floor(diffDays / 7)} semana(s) atrás`
  }

  if (workouts.length === 0) {
    return (
      <div className="px-4 py-12 text-center">
        <Dumbbell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="font-semibold mb-2">Nenhum treino configurado</h3>
        <p className="text-sm text-muted-foreground">
          Complete o onboarding para criar seu plano de treinos personalizado.
        </p>
      </div>
    )
  }

  return (
    <div className="px-4 space-y-3">
      {sortedWorkouts.map((workout) => {
        const isToday = workout.day_of_week === today
        const exerciseCount = workout.workout_exercises?.length || 0
        const muscleGroups = [...new Set(
          workout.workout_exercises?.map(e => e.exercises.muscle_group) || []
        )]
        const lastCompleted = getLastCompleted(workout.id)

        return (
          <Link
            key={workout.id}
            href={`/workout/${workout.id}`}
            className={`block bg-card rounded-2xl p-4 border transition-all active:scale-[0.98] ${
              isToday ? 'border-primary/50 bg-primary/5' : 'border-border'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-medium ${
                    isToday ? 'text-primary' : 'text-muted-foreground'
                  }`}>
                    {dayNames[workout.day_of_week]}
                    {isToday && ' - Hoje'}
                  </span>
                </div>
                <h3 className="font-semibold mb-2">{workout.name}</h3>
                
                <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{workout.estimated_duration} min</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Dumbbell className="w-4 h-4" />
                    <span>{exerciseCount} exercícios</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {muscleGroups.slice(0, 3).map((group) => (
                    <span 
                      key={group}
                      className="px-2 py-0.5 bg-secondary rounded-full text-xs capitalize"
                    >
                      {translateMuscleGroup(group)}
                    </span>
                  ))}
                </div>

                {lastCompleted && (
                  <p className="text-xs text-muted-foreground mt-3">
                    Último: {lastCompleted}
                  </p>
                )}
              </div>
              
              <ChevronRight className="w-5 h-5 text-muted-foreground mt-1" />
            </div>
          </Link>
        )
      })}
    </div>
  )
}

function translateMuscleGroup(group: string): string {
  const translations: Record<string, string> = {
    chest: 'Peito',
    back: 'Costas',
    legs: 'Pernas',
    shoulders: 'Ombros',
    biceps: 'Bíceps',
    triceps: 'Tríceps',
    core: 'Core',
  }
  return translations[group] || group
}
