'use client'

import { Button } from '@/components/ui/button'
import { ChevronLeft, Baby, User, Award } from 'lucide-react'

interface FitnessLevelStepProps {
  selected?: string
  onSelect: (level: string) => void
  onBack: () => void
}

const levels = [
  {
    id: 'beginner',
    icon: Baby,
    title: 'Iniciante',
    description: 'Nunca treinei ou estou voltando após muito tempo',
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
  },
  {
    id: 'intermediate',
    icon: User,
    title: 'Intermediário',
    description: 'Treino regularmente há alguns meses',
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-500/10',
  },
  {
    id: 'advanced',
    icon: Award,
    title: 'Avançado',
    description: 'Treino consistentemente há mais de 1 ano',
    color: 'text-red-500',
    bgColor: 'bg-red-500/10',
  },
]

export function FitnessLevelStep({ selected, onSelect, onBack }: FitnessLevelStepProps) {
  return (
    <div className="min-h-screen flex flex-col px-6 pt-16 pb-12">
      <button 
        onClick={onBack}
        className="flex items-center gap-1 text-muted-foreground mb-6 -ml-1"
      >
        <ChevronLeft className="w-5 h-5" />
        <span>Voltar</span>
      </button>

      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">Qual seu nível de experiência?</h1>
        <p className="text-muted-foreground">
          Isso nos ajuda a ajustar a intensidade dos treinos.
        </p>
      </div>

      <div className="flex-1 flex flex-col gap-3">
        {levels.map((level) => (
          <button
            key={level.id}
            onClick={() => onSelect(level.id)}
            className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${
              selected === level.id
                ? 'border-primary bg-primary/10'
                : 'border-border bg-card hover:border-primary/50'
            }`}
          >
            <div className={`p-3 rounded-xl ${level.bgColor}`}>
              <level.icon className={`w-6 h-6 ${level.color}`} />
            </div>
            <div>
              <h3 className="font-semibold">{level.title}</h3>
              <p className="text-sm text-muted-foreground">{level.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
