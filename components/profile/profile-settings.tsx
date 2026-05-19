'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { 
  User, 
  Target, 
  Scale, 
  Ruler, 
  LogOut, 
  ChevronRight,
  Moon,
  Bell,
  HelpCircle,
  Shield
} from 'lucide-react'

interface ProfileSettingsProps {
  userId: string
  profile: {
    weight: number | null
    height: number | null
    goal: string | null
    fitness_level: string | null
  } | null
}

export function ProfileSettings({ userId, profile }: ProfileSettingsProps) {
  const router = useRouter()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  const profileItems = [
    {
      icon: Scale,
      label: 'Peso',
      value: profile?.weight ? `${profile.weight} kg` : 'Não informado',
    },
    {
      icon: Ruler,
      label: 'Altura',
      value: profile?.height ? `${profile.height} cm` : 'Não informado',
    },
    {
      icon: Target,
      label: 'Objetivo',
      value: translateGoal(profile?.goal),
    },
    {
      icon: User,
      label: 'Nível',
      value: translateLevel(profile?.fitness_level),
    },
  ]

  const settingsItems = [
    { icon: Bell, label: 'Notificações' },
    { icon: Moon, label: 'Modo Escuro', value: 'Ativado' },
    { icon: Shield, label: 'Privacidade' },
    { icon: HelpCircle, label: 'Ajuda & Suporte' },
  ]

  return (
    <div className="space-y-6">
      {/* Profile Info */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="px-4 py-3 border-b border-border">
          <h3 className="font-semibold text-sm">Informações</h3>
        </div>
        <div className="divide-y divide-border">
          {profileItems.map((item) => (
            <div 
              key={item.label}
              className="flex items-center justify-between px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm">{item.label}</span>
              </div>
              <span className="text-sm text-muted-foreground">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="px-4 py-3 border-b border-border">
          <h3 className="font-semibold text-sm">Configurações</h3>
        </div>
        <div className="divide-y divide-border">
          {settingsItems.map((item) => (
            <button 
              key={item.label}
              className="flex items-center justify-between px-4 py-3 w-full text-left hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.value && (
                  <span className="text-sm text-muted-foreground">{item.value}</span>
                )}
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Logout Button */}
      <Button
        onClick={handleLogout}
        disabled={isLoggingOut}
        variant="outline"
        className="w-full h-12 rounded-xl text-destructive border-destructive/30 hover:bg-destructive/10"
      >
        {isLoggingOut ? (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-destructive/30 border-t-destructive rounded-full animate-spin" />
            Saindo...
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <LogOut className="w-4 h-4" />
            Sair da Conta
          </div>
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        FitForge v1.0.0
      </p>
    </div>
  )
}

function translateGoal(goal: string | null | undefined): string {
  if (!goal) return 'Não definido'
  const translations: Record<string, string> = {
    lose_weight: 'Perder Peso',
    gain_muscle: 'Ganhar Massa',
    maintain: 'Manter Forma',
    improve_health: 'Melhorar Saúde',
  }
  return translations[goal] || goal
}

function translateLevel(level: string | null | undefined): string {
  if (!level) return 'Não definido'
  const translations: Record<string, string> = {
    beginner: 'Iniciante',
    intermediate: 'Intermediário',
    advanced: 'Avançado',
  }
  return translations[level] || level
}
