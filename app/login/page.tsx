"use client"
export const dynamic = "force-dynamic"

import { Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import AuthExperience from "@/components/auth-experience"

const HERO = "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1400&q=80"

export default function LoginPage() {
  return <Suspense fallback={null}><Inner /></Suspense>
}

function Inner() {
  const router = useRouter()
  const params = useSearchParams()
  const supabase = createClient()

  async function onLogin(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error || !data.user) return "E-mail ou senha incorretos."
    const { data: prof } = await supabase.from("profiles").select("role").eq("id", data.user.id).maybeSingle()
    const next = params.get("next")
    router.push((prof as { role?: string } | null)?.role === "admin" ? "/admin" : next || "/dashboard")
    router.refresh()
  }
  async function onGoogle() {
    const next = params.get("next") || "/dashboard"
    await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}` } })
  }

  return (
    <AuthExperience
      mode="login"
      appName="Gerenciamento de Tarefas"
      logoSrc="/brand-logo.png"
      siteUrl="/"
      loginUrl="/login"
      registerUrl="/register"
      heroImageSrc={HERO}
      heroTagline="Organize tarefas, prazos e equipe num só lugar."
      accent="#6366f1"
      onLogin={onLogin}
      onGoogle={onGoogle}
    />
  )
}
