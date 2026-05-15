'use client'

import { Flame, Clock, Zap } from 'lucide-react'

interface QuickStatsProps {
  totalWorkouts: number
  totalMinutes: number
  totalCalories: number
}

export function QuickStats({ totalWorkouts, totalMinutes, totalCalories }: QuickStatsProps) {
  const stats = [
    {
      icon: Zap,
      value: totalWorkouts,
      label: 'Treinos',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
    },
    {
      icon: Clock,
      value: totalMinutes,
      label: 'Minutos',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      icon: Flame,
      value: totalCalories,
      label: 'Calorias',
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
  ]

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map((stat) => (
        <div 
          key={stat.label}
          className="bg-card rounded-2xl p-4 border border-border"
        >
          <div className={`${stat.bgColor} w-10 h-10 rounded-xl flex items-center justify-center mb-3`}>
            <stat.icon className={`w-5 h-5 ${stat.color}`} />
          </div>
          <p className="text-2xl font-bold">{stat.value}</p>
          <p className="text-xs text-muted-foreground">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}
