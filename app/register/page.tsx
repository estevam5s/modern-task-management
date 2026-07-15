"use client"
export const dynamic = "force-dynamic"

import { Suspense } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import AuthExperience from "@/components/auth-experience"

const HERO = "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1400&q=80" // organização/tarefas

export default function RegisterPage() {
  return <Suspense fallback={null}><Inner /></Suspense>
}

function Inner() {
  const router = useRouter()
  const supabase = createClient()

  async function onRegister({ name, email, password }: { name: string; email: string; password: string }) {
    const check = await fetch("/api/signup-check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) }).then((r) => r.json()).catch(() => ({ ok: true }))
    if (check && check.ok === false) return check.message || "Não foi possível criar a conta."
    const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/onboarding`, data: { full_name: name } } })
    if (error || !data.user) return error?.message || "Erro ao criar conta."
    router.push("/onboarding"); router.refresh()
  }
  async function onGoogle() {
    await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${window.location.origin}/auth/callback?next=/dashboard` } })
  }

  return (
    <AuthExperience
      mode="register"
      appName="Gerenciamento de Tarefas"
      logoSrc="/brand-logo.png"
      siteUrl="/"
      loginUrl="/login"
      registerUrl="/register"
      heroImageSrc={HERO}
      heroTagline="Organize tarefas, prazos e equipe num só lugar."
      accent="#6366f1"
      onRegister={onRegister}
      onGoogle={onGoogle}
    />
  )
}
