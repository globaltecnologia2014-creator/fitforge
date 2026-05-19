'use client'

import { Button } from '@/components/ui/button'
import { Trophy, Clock, Dumbbell, Flame } from 'lucide-react'
import confetti from 'canvas-confetti'
import { useEffect } from 'react'

interface WorkoutCompleteProps {
  duration: number
  exerciseCount: number
  onClose: () => void
}

export function WorkoutComplete({ duration, exerciseCount, onClose }: WorkoutCompleteProps) {
  const minutes = Math.ceil(duration / 60)
  const calories = Math.round(minutes * 8)

  useEffect(() => {
    // Confetti animation
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#4ade80', '#22c55e', '#16a34a'],
    })
  }, [])

  return (
    <div className="fixed inset-0 bg-background flex flex-col items-center justify-center px-6 z-50">
      <div className="bg-primary/10 p-6 rounded-full mb-6">
        <Trophy className="w-16 h-16 text-primary" />
      </div>

      <h1 className="text-3xl font-bold mb-2">Treino Concluído!</h1>
      <p className="text-muted-foreground text-center mb-8">
        Excelente trabalho! Continue assim para alcançar seus objetivos.
      </p>

      <div className="grid grid-cols-3 gap-4 w-full max-w-sm mb-10">
        <div className="bg-card rounded-2xl p-4 text-center border border-border">
          <Clock className="w-6 h-6 text-blue-500 mx-auto mb-2" />
          <p className="text-2xl font-bold">{minutes}</p>
          <p className="text-xs text-muted-foreground">Minutos</p>
        </div>
        <div className="bg-card rounded-2xl p-4 text-center border border-border">
          <Dumbbell className="w-6 h-6 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold">{exerciseCount}</p>
          <p className="text-xs text-muted-foreground">Exercícios</p>
        </div>
        <div className="bg-card rounded-2xl p-4 text-center border border-border">
          <Flame className="w-6 h-6 text-orange-500 mx-auto mb-2" />
          <p className="text-2xl font-bold">{calories}</p>
          <p className="text-xs text-muted-foreground">Calorias</p>
        </div>
      </div>

      <Button 
        onClick={onClose}
        className="w-full max-w-sm h-14 rounded-2xl font-semibold"
      >
        Voltar ao Início
      </Button>
    </div>
  )
}
