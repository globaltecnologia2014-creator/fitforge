import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { AlertCircle } from 'lucide-react'

export default function AuthErrorPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-background">
      <div className="bg-destructive/10 p-4 rounded-full mb-6">
        <AlertCircle className="w-12 h-12 text-destructive" />
      </div>
      <h1 className="text-2xl font-bold mb-2">Erro de Autenticação</h1>
      <p className="text-muted-foreground text-center mb-8">
        Ocorreu um erro ao fazer login. Por favor, tente novamente.
      </p>
      <Button asChild className="rounded-xl">
        <Link href="/auth/login">Tentar novamente</Link>
      </Button>
    </div>
  )
}
