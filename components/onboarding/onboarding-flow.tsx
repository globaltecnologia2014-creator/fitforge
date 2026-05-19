'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { GoalStep } from './steps/goal-step'
import { FitnessLevelStep } from './steps/fitness-level-step'
import { PersonalInfoStep } from './steps/personal-info-step'
import { WelcomeStep } from './steps/welcome-step'

interface OnboardingFlowProps {
  userId: string
  initialProfile: {
    name: string | null
    avatar_url: string | null
  } | null
}

export type OnboardingData = {
  goal: string
  fitnessLevel: string
  weight: number
  height: number
  dateOfBirth: string
}

export function OnboardingFlow({ userId, initialProfile }: OnboardingFlowProps) {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [data, setData] = useState<Partial<OnboardingData>>({})

  const updateData = (newData: Partial<OnboardingData>) => {
    setData(prev => ({ ...prev, ...newData }))
  }

  const handleComplete = async () => {
    setIsLoading(true)
    const supabase = createClient()

    const { error } = await supabase
      .from('profiles')
      .update({
        goal: data.goal,
        fitness_level: data.fitnessLevel,
        weight: data.weight,
        height: data.height,
        date_of_birth: data.dateOfBirth,
        onboarding_completed: true,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)

    if (error) {
      console.error('Error updating profile:', error)
      setIsLoading(false)
      return
    }

    // Criar um plano de treino inicial baseado no objetivo e nível
    await createInitialWorkoutPlan(userId, data.goal!, data.fitnessLevel!)

    router.push('/home')
  }

  const createInitialWorkoutPlan = async (
    userId: string,
    goal: string,
    fitnessLevel: string
  ) => {
    const supabase = createClient()

    const planName = getPlanName(goal)
    
    // Criar o plano
    const { data: plan, error: planError } = await supabase
      .from('workout_plans')
      .insert({
        user_id: userId,
        name: planName,
        description: `Plano personalizado para ${getGoalDescription(goal)}`,
        difficulty: fitnessLevel,
        duration_weeks: 4,
        is_active: true,
      })
      .select()
      .single()

    if (planError || !plan) return

    // Buscar exercícios
    const { data: exercises } = await supabase
      .from('exercises')
      .select('*')

    if (!exercises) return

    // Criar treinos baseados no objetivo
    const workoutSchedule = getWorkoutSchedule(goal, fitnessLevel)
    
    for (const workout of workoutSchedule) {
      const { data: createdWorkout } = await supabase
        .from('workouts')
        .insert({
          plan_id: plan.id,
          name: workout.name,
          day_of_week: workout.dayOfWeek,
          estimated_duration: workout.duration,
        })
        .select()
        .single()

      if (createdWorkout) {
        const workoutExercises = exercises
          .filter(e => workout.muscleGroups.includes(e.muscle_group))
          .slice(0, 5)
          .map((e, index) => ({
            workout_id: createdWorkout.id,
            exercise_id: e.id,
            sets: fitnessLevel === 'beginner' ? 3 : fitnessLevel === 'intermediate' ? 4 : 5,
            reps: goal === 'gain_muscle' ? 10 : 15,
            rest_seconds: goal === 'gain_muscle' ? 90 : 60,
            order_index: index,
          }))

        await supabase.from('workout_exercises').insert(workoutExercises)
      }
    }
  }

  const steps = [
    <WelcomeStep 
      key="welcome" 
      userName={initialProfile?.name || 'Atleta'} 
      onNext={() => setStep(1)} 
    />,
    <GoalStep 
      key="goal" 
      selected={data.goal} 
      onSelect={(goal) => {
        updateData({ goal })
        setStep(2)
      }} 
    />,
    <FitnessLevelStep 
      key="fitness" 
      selected={data.fitnessLevel} 
      onSelect={(level) => {
        updateData({ fitnessLevel: level })
        setStep(3)
      }}
      onBack={() => setStep(1)}
    />,
    <PersonalInfoStep 
      key="personal" 
      data={data}
      onUpdate={updateData}
      onComplete={handleComplete}
      onBack={() => setStep(2)}
      isLoading={isLoading}
    />,
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-secondary z-50">
        <div 
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${((step + 1) / steps.length) * 100}%` }}
        />
      </div>

      {steps[step]}
    </div>
  )
}

function getPlanName(goal: string): string {
  switch (goal) {
    case 'lose_weight': return 'Plano Queima Total'
    case 'gain_muscle': return 'Plano Força Máxima'
    case 'maintain': return 'Plano Equilíbrio'
    case 'improve_health': return 'Plano Saúde & Bem-estar'
    default: return 'Plano Personalizado'
  }
}

function getGoalDescription(goal: string): string {
  switch (goal) {
    case 'lose_weight': return 'perda de peso'
    case 'gain_muscle': return 'ganho de massa muscular'
    case 'maintain': return 'manutenção física'
    case 'improve_health': return 'melhoria da saúde'
    default: return 'seus objetivos'
  }
}

function getWorkoutSchedule(goal: string, _level: string) {
  if (goal === 'gain_muscle') {
    return [
      { name: 'Treino A - Peito e Tríceps', dayOfWeek: 1, duration: 60, muscleGroups: ['chest', 'triceps'] },
      { name: 'Treino B - Costas e Bíceps', dayOfWeek: 3, duration: 60, muscleGroups: ['back', 'biceps'] },
      { name: 'Treino C - Pernas', dayOfWeek: 5, duration: 60, muscleGroups: ['legs'] },
      { name: 'Treino D - Ombros e Core', dayOfWeek: 6, duration: 45, muscleGroups: ['shoulders', 'core'] },
    ]
  }
  
  return [
    { name: 'Treino Full Body A', dayOfWeek: 1, duration: 45, muscleGroups: ['chest', 'back', 'legs'] },
    { name: 'Treino Full Body B', dayOfWeek: 3, duration: 45, muscleGroups: ['shoulders', 'biceps', 'triceps'] },
    { name: 'Treino Full Body C', dayOfWeek: 5, duration: 45, muscleGroups: ['legs', 'core'] },
  ]
}
