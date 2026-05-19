'use client'

import Link from 'next/link'
import { Play, Clock, Dumbbell } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface TodayWorkoutProps {
  workout: {
    id: string
    name: string
    estimated_duration: number
    workout_exercises: Array<{
      id: string
      exercises: {
        muscle_group: string
      }
    }>
  } | null | undefined
  planName?: string
}

export function TodayWorkout({ workout, planName }: TodayWorkoutProps) {
  if (!workout) {
    return (
      <div className="bg-card rounded-3xl p-6 border border-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-primary/10 p-2 rounded-xl">
            <Dumbbell className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Hoje</p>
            <h2 className="font-semibold">Dia de Descanso</h2>
          </div>
        </div>
        <p className="text-muted-foreground text-sm">
          Aproveite para descansar e recuperar os músculos. Volte amanhã ainda mais forte!
        </p>
      </div>
    )
  }

  const exerciseCount = workout.workout_exercises?.length || 0
  const muscleGroups = [...new Set(
    workout.workout_exercises?.map(e => e.exercises.muscle_group) || []
  )]

  return (
    <div className="bg-gradient-to-br from-primary/20 via-primary/10 to-transparent rounded-3xl p-6 border border-primary/20">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-primary font-medium">{planName}</p>
          <h2 className="text-xl font-bold mt-1">{workout.name}</h2>
        </div>
        <div className="bg-primary/20 px-3 py-1 rounded-full">
          <span className="text-xs font-medium text-primary">Hoje</span>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Clock className="w-4 h-4" />
          <span>{workout.estimated_duration} min</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Dumbbell className="w-4 h-4" />
          <span>{exerciseCount} exercícios</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {muscleGroups.map((group) => (
          <span 
            key={group}
            className="px-3 py-1 bg-secondary rounded-full text-xs font-medium capitalize"
          >
            {translateMuscleGroup(group)}
          </span>
        ))}
      </div>

      <Button asChild className="w-full h-12 rounded-2xl font-semibold">
        <Link href={`/workout/${workout.id}`}>
          <Play className="w-5 h-5 mr-2 fill-current" />
          Iniciar Treino
        </Link>
      </Button>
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
