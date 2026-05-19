import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { SplashScreen } from '@/components/splash-screen'

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    // Verificar se completou onboarding
    const { data: profile } = await supabase
      .from('profiles')
      .select('onboarding_completed')
      .eq('id', user.id)
      .single()

    if (!profile?.onboarding_completed) {
      redirect('/onboarding')
    }
    redirect('/home')
  }

  return <SplashScreen />
}
