'use client'

import { Target, Dumbbell, Scale, Heart } from 'lucide-react'

interface GoalStepProps {
  selected?: string
  onSelect: (goal: string) => void
}

const goals = [
  {
    id: 'lose_weight',
    icon: Scale,
    title: 'Perder Peso',
    description: 'Queimar gordura e definir o corpo',
  },
  {
    id: 'gain_muscle',
    icon: Dumbbell,
    title: 'Ganhar Massa',
    description: 'Construir músculos e ficar mais forte',
  },
  {
    id: 'maintain',
    icon: Target,
    title: 'Manter Forma',
    description: 'Manter o condicionamento atual',
  },
  {
    id: 'improve_health',
    icon: Heart,
    title: 'Melhorar Saúde',
    description: 'Foco em saúde e bem-estar geral',
  },
]

export function GoalStep({ selected, onSelect }: GoalStepProps) {
  return (
    <div className="min-h-screen flex flex-col px-6 pt-16 pb-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">Qual é seu objetivo?</h1>
        <p className="text-muted-foreground">
          Vamos personalizar seus treinos baseado no que você quer alcançar.
        </p>
      </div>

      <div className="flex-1 flex flex-col gap-3">
        {goals.map((goal) => (
          <button
            key={goal.id}
            onClick={() => onSelect(goal.id)}
            className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${
              selected === goal.id
                ? 'border-primary bg-primary/10'
                : 'border-border bg-card hover:border-primary/50'
            }`}
          >
            <div className={`p-3 rounded-xl ${
              selected === goal.id ? 'bg-primary text-primary-foreground' : 'bg-secondary'
            }`}>
              <goal.icon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold">{goal.title}</h3>
              <p className="text-sm text-muted-foreground">{goal.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
