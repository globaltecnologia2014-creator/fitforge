'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { SkipForward } from 'lucide-react'

interface RestTimerProps {
  seconds: number
  onComplete: () => void
  onSkip: () => void
}

export function RestTimer({ seconds, onComplete, onSkip }: RestTimerProps) {
  const [remaining, setRemaining] = useState(seconds)
  const progress = ((seconds - remaining) / seconds) * 100

  useEffect(() => {
    if (remaining <= 0) {
      onComplete()
      return
    }

    const timer = setInterval(() => {
      setRemaining(prev => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [remaining, onComplete])

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm flex flex-col items-center justify-center z-50">
      <p className="text-muted-foreground mb-4">Descanse</p>
      
      <div className="relative w-48 h-48 mb-8">
        {/* Background circle */}
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="88"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-secondary"
          />
          <circle
            cx="96"
            cy="96"
            r="88"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={553}
            strokeDashoffset={553 - (553 * progress) / 100}
            className="text-primary transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-5xl font-bold font-mono">{remaining}</span>
        </div>
      </div>

      <Button
        onClick={onSkip}
        variant="outline"
        className="rounded-xl"
      >
        <SkipForward className="w-4 h-4 mr-2" />
        Pular Descanso
      </Button>
    </div>
  )
}
