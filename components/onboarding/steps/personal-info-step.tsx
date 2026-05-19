'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ChevronLeft, Ruler, Scale, Calendar } from 'lucide-react'
import { type OnboardingData } from '../onboarding-flow'

interface PersonalInfoStepProps {
  data: Partial<OnboardingData>
  onUpdate: (data: Partial<OnboardingData>) => void
  onComplete: () => void
  onBack: () => void
  isLoading: boolean
}

export function PersonalInfoStep({ 
  data, 
  onUpdate, 
  onComplete, 
  onBack,
  isLoading 
}: PersonalInfoStepProps) {
  const isValid = data.weight && data.height && data.dateOfBirth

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
        <h1 className="text-2xl font-bold mb-2">Informações Pessoais</h1>
        <p className="text-muted-foreground">
          Usamos esses dados para calcular métricas e personalizar seus treinos.
        </p>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        <div className="space-y-2">
          <Label htmlFor="weight" className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-muted-foreground" />
            Peso (kg)
          </Label>
          <Input
            id="weight"
            type="number"
            placeholder="70"
            value={data.weight || ''}
            onChange={(e) => onUpdate({ weight: parseFloat(e.target.value) })}
            className="h-14 rounded-xl text-lg bg-card border-border"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="height" className="flex items-center gap-2">
            <Ruler className="w-4 h-4 text-muted-foreground" />
            Altura (cm)
          </Label>
          <Input
            id="height"
            type="number"
            placeholder="175"
            value={data.height || ''}
            onChange={(e) => onUpdate({ height: parseFloat(e.target.value) })}
            className="h-14 rounded-xl text-lg bg-card border-border"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="dob" className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            Data de Nascimento
          </Label>
          <Input
            id="dob"
            type="date"
            value={data.dateOfBirth || ''}
            onChange={(e) => onUpdate({ dateOfBirth: e.target.value })}
            className="h-14 rounded-xl text-lg bg-card border-border"
          />
        </div>
      </div>

      <Button 
        onClick={onComplete}
        disabled={!isValid || isLoading}
        className="w-full h-14 text-base font-semibold rounded-2xl mt-8"
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            Criando seu plano...
          </div>
        ) : (
          'Concluir Configuração'
        )}
      </Button>
    </div>
  )
}
