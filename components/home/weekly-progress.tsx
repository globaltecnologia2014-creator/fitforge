'use client'

import { Check } from 'lucide-react'

interface WeeklyProgressProps {
  sessions: Array<{
    id: string
    created_at: string
  }>
  workouts: Array<{
    id: string
    day_of_week: number
  }>
}

const weekDays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

export function WeeklyProgress({ sessions, workouts }: WeeklyProgressProps) {
  const today = new Date().getDay()
  
  // Dias com treino agendado
  const scheduledDays = new Set(workouts.map(w => w.day_of_week))
  
  // Dias com treino completado esta semana
  const completedDays = new Set(
    sessions.map(s => new Date(s.created_at).getDay())
  )

  return (
    <div className="bg-card rounded-3xl p-6 border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Progresso da Semana</h3>
        <span className="text-sm text-muted-foreground">
          {completedDays.size}/{scheduledDays.size} treinos
        </span>
      </div>

      <div className="flex justify-between">
        {weekDays.map((day, index) => {
          const isToday = index === today
          const isScheduled = scheduledDays.has(index)
          const isCompleted = completedDays.has(index)
          const isPast = index < today

          return (
            <div key={index} className="flex flex-col items-center gap-2">
              <span className={`text-xs font-medium ${
                isToday ? 'text-primary' : 'text-muted-foreground'
              }`}>
                {day}
              </span>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                isCompleted
                  ? 'bg-primary text-primary-foreground'
                  : isToday && isScheduled
                    ? 'bg-primary/20 border-2 border-primary'
                    : isScheduled && isPast
                      ? 'bg-destructive/20 border-2 border-destructive/50'
                      : isScheduled
                        ? 'bg-secondary border-2 border-border'
                        : 'bg-transparent'
              }`}>
                {isCompleted ? (
                  <Check className="w-5 h-5" />
                ) : isScheduled ? (
                  <span className={`w-2 h-2 rounded-full ${
                    isToday ? 'bg-primary' : isPast ? 'bg-destructive/50' : 'bg-muted-foreground'
                  }`} />
                ) : null}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
