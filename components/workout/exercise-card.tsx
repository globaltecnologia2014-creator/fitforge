'use client'

import { Dumbbell } from 'lucide-react'

interface ExerciseCardProps {
  exercise: {
    name: string
    description: string
    muscle_group: string
    equipment: string | null
  }
  currentSet: number
  totalSets: number
  reps: number
  weight: number | null
  completedSets: number
}

export function ExerciseCard({ 
  exercise, 
  currentSet, 
  totalSets, 
  reps, 
  weight,
  completedSets 
}: ExerciseCardProps) {
  return (
    <div className="bg-card rounded-3xl p-6 border border-border">
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-primary/10 p-3 rounded-2xl">
          <Dumbbell className="w-8 h-8 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-bold">{exercise.name}</h2>
          <p className="text-sm text-muted-foreground capitalize">
            {translateMuscleGroup(exercise.muscle_group)}
            {exercise.equipment && ` • ${exercise.equipment}`}
          </p>
        </div>
      </div>

      <p className="text-muted-foreground mb-6 leading-relaxed">
        {exercise.description}
      </p>

      {/* Set indicators */}
      <div className="flex items-center justify-center gap-2 mb-6">
        {Array.from({ length: totalSets }).map((_, i) => (
          <div 
            key={i}
            className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
              i < completedSets
                ? 'bg-primary text-primary-foreground'
                : i === completedSets
                  ? 'bg-primary/20 border-2 border-primary text-primary'
                  : 'bg-secondary text-muted-foreground'
            }`}
          >
            {i + 1}
          </div>
        ))}
      </div>

      {/* Current set info */}
      <div className="bg-secondary/50 rounded-2xl p-4 text-center">
        <p className="text-sm text-muted-foreground mb-1">Série {currentSet}</p>
        <p className="text-3xl font-bold">
          {reps} <span className="text-lg font-normal text-muted-foreground">reps</span>
          {weight && (
            <>
              {' • '}{weight} <span className="text-lg font-normal text-muted-foreground">kg</span>
            </>
          )}
        </p>
      </div>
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
