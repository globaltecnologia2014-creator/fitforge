'use client'

import { Dumbbell, Clock, Flame, Zap } from 'lucide-react'

interface ProfileStatsProps {
  totalWorkouts: number
  totalMinutes: number
  totalCalories: number
  streak: number
}

export function ProfileStats({ totalWorkouts, totalMinutes, totalCalories, streak }: ProfileStatsProps) {
  const stats = [
    {
      icon: Dumbbell,
      value: totalWorkouts,
      label: 'Treinos',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Clock,
      value: Math.round(totalMinutes / 60),
      label: 'Horas',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      icon: Flame,
      value: Math.round(totalCalories / 1000),
      suffix: 'k',
      label: 'Calorias',
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      icon: Zap,
      value: streak,
      label: 'Streak',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
    },
  ]

  return (
    <div className="grid grid-cols-4 gap-2">
      {stats.map((stat) => (
        <div 
          key={stat.label}
          className="bg-card rounded-2xl p-3 text-center border border-border"
        >
          <div className={`${stat.bgColor} w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2`}>
            <stat.icon className={`w-5 h-5 ${stat.color}`} />
          </div>
          <p className="text-xl font-bold">
            {stat.value}{stat.suffix || ''}
          </p>
          <p className="text-[10px] text-muted-foreground">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}
