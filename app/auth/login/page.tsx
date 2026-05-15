'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Dumbbell, Flame, Target, TrendingUp } from 'lucide-react'

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)

  const handleGoogleLogin = async () => {
    setIsLoading(true)
    const supabase = createClient()
    
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? 
          `${window.location.origin}/auth/callback`,
      },
    })
  }

  const features = [
    { icon: Target, text: 'Treinos Personalizados' },
    { icon: TrendingUp, text: 'Acompanhe seu Progresso' },
    { icon: Flame, text: 'Queime Calorias' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header com Logo */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pt-12">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150" />
          <div className="relative bg-primary/10 p-5 rounded-3xl border border-primary/20">
            <Dumbbell className="w-12 h-12 text-primary" />
          </div>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-center">
          Fit<span className="text-primary">Forge</span>
        </h1>
        <p className="text-muted-foreground text-center mt-2 max-w-xs">
          Transforme seu corpo com treinos personalizados e acompanhamento inteligente
        </p>

        {/* Features */}
        <div className="flex flex-col gap-3 mt-10 w-full max-w-xs">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 bg-card/50 rounded-xl p-4 border border-border/50"
            >
              <div className="bg-primary/10 p-2 rounded-lg">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-sm font-medium">{feature.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="px-6 pb-12 pt-8">
        <Button 
          onClick={handleGoogleLogin}
          disabled={isLoading}
          className="w-full h-14 text-base font-semibold rounded-2xl bg-foreground text-background hover:bg-foreground/90"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full animate-spin" />
              Conectando...
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continuar com Google
            </div>
          )}
        </Button>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Ao continuar, você concorda com nossos{' '}
          <span className="underline">Termos de Serviço</span> e{' '}
          <span className="underline">Política de Privacidade</span>
        </p>
      </div>
    </div>
  )
}
