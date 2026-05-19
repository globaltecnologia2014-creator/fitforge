'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Dumbbell } from 'lucide-react'

export function SplashScreen() {
  const router = useRouter()
  const [show, setShow] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false)
      setTimeout(() => {
        router.push('/auth/login')
      }, 300)
    }, 2000)

    return () => clearTimeout(timer)
  }, [router])

  return (
    <div 
      className={`fixed inset-0 flex flex-col items-center justify-center bg-background transition-opacity duration-300 ${
        show ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="flex flex-col items-center gap-4 animate-pulse">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150" />
          <div className="relative bg-primary/10 p-6 rounded-3xl border border-primary/20">
            <Dumbbell className="w-16 h-16 text-primary" />
          </div>
        </div>
        <div className="text-center mt-4">
          <h1 className="text-4xl font-bold tracking-tight">
            Fit<span className="text-primary">Forge</span>
          </h1>
          <p className="text-muted-foreground mt-2">Seu Personal Trainer Digital</p>
        </div>
      </div>
    </div>
  )
}
