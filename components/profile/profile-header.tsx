'use client'

import Image from 'next/image'
import { Settings } from 'lucide-react'

interface ProfileHeaderProps {
  profile: {
    name: string | null
    email: string | null
    avatar_url: string | null
    goal: string | null
    fitness_level: string | null
  } | null
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  const name = profile?.name || 'Atleta'
  const firstName = name.split(' ')[0]

  return (
    <header className="relative px-4 pt-12 pb-8">
      <div className="absolute top-12 right-4">
        <button className="p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </div>

      <div className="flex flex-col items-center">
        <div className="relative w-24 h-24 rounded-full overflow-hidden bg-secondary mb-4 ring-4 ring-primary/20">
          {profile?.avatar_url ? (
            <Image
              src={profile.avatar_url}
              alt={name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-primary">
              {firstName[0]}
            </div>
          )}
        </div>

        <h1 className="text-2xl font-bold">{name}</h1>
        <p className="text-muted-foreground text-sm">{profile?.email}</p>

        <div className="flex items-center gap-2 mt-3">
          {profile?.goal && (
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
              {translateGoal(profile.goal)}
            </span>
          )}
          {profile?.fitness_level && (
            <span className="px-3 py-1 bg-secondary rounded-full text-xs font-medium capitalize">
              {translateLevel(profile.fitness_level)}
            </span>
          )}
        </div>
      </div>
    </header>
  )
}

function translateGoal(goal: string): string {
  const translations: Record<string, string> = {
    lose_weight: 'Perder Peso',
    gain_muscle: 'Ganhar Massa',
    maintain: 'Manter Forma',
    improve_health: 'Melhorar Saúde',
  }
  return translations[goal] || goal
}

function translateLevel(level: string): string {
  const translations: Record<string, string> = {
    beginner: 'Iniciante',
    intermediate: 'Intermediário',
    advanced: 'Avançado',
  }
  return translations[level] || level
}
