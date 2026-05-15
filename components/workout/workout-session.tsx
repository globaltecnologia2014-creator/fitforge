'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { ChevronLeft, Play, Pause, Check, Clock, X } from 'lucide-react'
import { ExerciseCard } from './exercise-card'
import { RestTimer } from './rest-timer'
import { WorkoutComplete } from './workout-complete'

interface WorkoutSessionProps {
  workout: {
    id: string
    name: string
    planName: string
    estimated_duration: number
    workout_exercises: Array<{
      id: string
      sets: number
      reps: number
      weight: number | null
      rest_seconds: number
      exercises: {
        id: string
        name: string
        description: string
        muscle_group: string
        equipment: string | null
      }
    }>
  }
  userId: string
}

export function WorkoutSession({ workout, userId }: WorkoutSessionProps) {
  const router = useRouter()
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [isStarted, setIsStarted] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0)
  const [currentSet, setCurrentSet] = useState(1)
  const [completedSets, setCompletedSets] = useState<Record<string, number[]>>({})
  const [showRestTimer, setShowRestTimer] = useState(false)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  const currentExercise = workout.workout_exercises[currentExerciseIndex]

  // Timer
  useEffect(() => {
    if (!isStarted || isPaused || isComplete) return

    const interval = setInterval(() => {
      setElapsedTime(prev => prev + 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [isStarted, isPaused, isComplete])

  const startWorkout = async () => {
    const supabase = createClient()
    
    const { data: session } = await supabase
      .from('workout_sessions')
      .insert({
        user_id: userId,
        workout_id: workout.id,
        started_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (session) {
      setSessionId(session.id)
      setIsStarted(true)
    }
  }

  const completeSet = useCallback(() => {
    const exerciseId = currentExercise.id
    const newCompletedSets = { ...completedSets }
    
    if (!newCompletedSets[exerciseId]) {
      newCompletedSets[exerciseId] = []
    }
    newCompletedSets[exerciseId].push(currentSet)
    setCompletedSets(newCompletedSets)

    // Verificar se completou todas as séries do exercício
    if (currentSet >= currentExercise.sets) {
      // Verificar se é o último exercício
      if (currentExerciseIndex >= workout.workout_exercises.length - 1) {
        finishWorkout(newCompletedSets)
        return
      }
      
      // Próximo exercício
      setCurrentExerciseIndex(prev => prev + 1)
      setCurrentSet(1)
    } else {
      // Próxima série
      setCurrentSet(prev => prev + 1)
    }

    // Mostrar timer de descanso
    setShowRestTimer(true)
  }, [currentExercise, currentSet, completedSets, currentExerciseIndex, workout.workout_exercises.length])

  const finishWorkout = async (finalCompletedSets: Record<string, number[]>) => {
    if (!sessionId) return

    const supabase = createClient()
    const durationMinutes = Math.ceil(elapsedTime / 60)
    const caloriesBurned = Math.round(durationMinutes * 8) // Estimativa simples

    await supabase
      .from('workout_sessions')
      .update({
        completed_at: new Date().toISOString(),
        duration_minutes: durationMinutes,
        calories_burned: caloriesBurned,
      })
      .eq('id', sessionId)

    // Salvar exercícios completados
    const sessionExercises = Object.entries(finalCompletedSets).map(([exerciseId, sets]) => ({
      session_id: sessionId,
      exercise_id: workout.workout_exercises.find(e => e.id === exerciseId)?.exercises.id,
      sets_completed: sets.length,
      reps_completed: sets.map(() => currentExercise.reps),
    }))

    await supabase.from('session_exercises').insert(sessionExercises)

    setIsComplete(true)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  if (isComplete) {
    return (
      <WorkoutComplete 
        duration={elapsedTime}
        exerciseCount={workout.workout_exercises.length}
        onClose={() => router.push('/home')}
      />
    )
  }

  if (!isStarted) {
    return (
      <div className="min-h-screen flex flex-col">
        <header className="px-4 pt-12 pb-6">
          <button 
            onClick={() => router.back()}
            className="flex items-center gap-1 text-muted-foreground mb-4"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
          <p className="text-sm text-primary font-medium">{workout.planName}</p>
          <h1 className="text-2xl font-bold mt-1">{workout.name}</h1>
        </header>

        <div className="flex-1 px-4 space-y-3 overflow-auto pb-32">
          {workout.workout_exercises.map((exercise, index) => (
            <div 
              key={exercise.id}
              className="bg-card rounded-2xl p-4 border border-border"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm font-medium">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">{exercise.exercises.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {exercise.sets} séries x {exercise.reps} reps
                    {exercise.weight && ` • ${exercise.weight}kg`}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur border-t border-border">
          <div className="flex items-center justify-between mb-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>~{workout.estimated_duration} min</span>
            </div>
            <span>{workout.workout_exercises.length} exercícios</span>
          </div>
          <Button 
            onClick={startWorkout}
            className="w-full h-14 rounded-2xl font-semibold text-base"
          >
            <Play className="w-5 h-5 mr-2 fill-current" />
            Iniciar Treino
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header com timer */}
      <header className="px-4 pt-12 pb-4 flex items-center justify-between">
        <button 
          onClick={() => {
            if (confirm('Tem certeza que deseja sair? O progresso será perdido.')) {
              router.back()
            }
          }}
          className="p-2 -ml-2"
        >
          <X className="w-6 h-6" />
        </button>
        
        <div className="flex items-center gap-3">
          <div className="text-2xl font-mono font-bold">
            {formatTime(elapsedTime)}
          </div>
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="p-2 rounded-full bg-secondary"
          >
            {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Progress bar */}
      <div className="px-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm text-muted-foreground">
            Exercício {currentExerciseIndex + 1} de {workout.workout_exercises.length}
          </span>
        </div>
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-300"
            style={{ 
              width: `${((currentExerciseIndex + (currentSet / currentExercise.sets)) / workout.workout_exercises.length) * 100}%` 
            }}
          />
        </div>
      </div>

      {/* Current exercise */}
      <div className="flex-1 px-4">
        <ExerciseCard 
          exercise={currentExercise.exercises}
          currentSet={currentSet}
          totalSets={currentExercise.sets}
          reps={currentExercise.reps}
          weight={currentExercise.weight}
          completedSets={completedSets[currentExercise.id]?.length || 0}
        />
      </div>

      {/* Complete set button */}
      <div className="p-4 pb-8">
        <Button 
          onClick={completeSet}
          disabled={isPaused}
          className="w-full h-16 rounded-2xl font-semibold text-lg"
        >
          <Check className="w-6 h-6 mr-2" />
          Completar Série {currentSet}
        </Button>
      </div>

      {/* Rest timer overlay */}
      {showRestTimer && (
        <RestTimer 
          seconds={currentExercise.rest_seconds}
          onComplete={() => setShowRestTimer(false)}
          onSkip={() => setShowRestTimer(false)}
        />
      )}
    </div>
  )
}
