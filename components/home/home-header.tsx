'use client'

import Image from 'next/image'
import { Bell } from 'lucide-react'

interface HomeHeaderProps {
  userName: string
  avatarUrl?: string | null
}

export function HomeHeader({ userName, avatarUrl }: HomeHeaderProps) {
  const firstName = userName.split(' ')[0]
  const greeting = getGreeting()

  return (
    <header className="px-4 pt-12 pb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 rounded-full overflow-hidden bg-secondary">
            {avatarUrl ? (
              <Image
                src={avatarUrl}
                alt={userName}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-lg font-semibold text-primary">
                {firstName[0]}
              </div>
            )}
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{greeting}</p>
            <h1 className="text-xl font-bold">{firstName}</h1>
          </div>
        </div>
        
        <button className="relative p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
        </button>
      </div>
    </header>
  )
}

function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'Bom dia,'
  if (hour < 18) return 'Boa tarde,'
  return 'Boa noite,'
}
