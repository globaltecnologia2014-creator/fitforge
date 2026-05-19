'use client'

import { Button } from '@/components/ui/button'
import { Sparkles } from 'lucide-react'

interface WelcomeStepProps {
  userName: string
  onNext: () => void
}

export function WelcomeStep({ userName, onNext }: WelcomeStepProps) {
  const firstName = userName.split(' ')[0]

  return (
    <div className="min-h-screen flex flex-col px-6 pt-16 pb-12">
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="bg-primary/10 p-4 rounded-2xl mb-6">
          <Sparkles className="w-10 h-10 text-primary" />
        </div>
        
        <h1 className="text-3xl font-bold text-center mb-3">
          Bem-vindo, {firstName}!
        </h1>
        
        <p className="text-muted-foreground text-center max-w-xs leading-relaxed">
          Vamos configurar seu perfil para criar treinos personalizados que se encaixam perfeitamente nos seus objetivos.
        </p>
      </div>

      <Button 
        onClick={onNext}
        className="w-full h-14 text-base font-semibold rounded-2xl"
      >
        Vamos começar
      </Button>
    </div>
  )
}
