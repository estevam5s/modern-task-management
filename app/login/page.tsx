"use client"
export const dynamic = "force-dynamic"

import { useState, Suspense } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Eye, EyeOff, Mail, Lock, ArrowRight, LayoutDashboard } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { isAdminEmail, hasValidProof } from "@/lib/tfa"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import AuthMascot from "@/components/auth-mascot"

export default function LoginPage() {
  return <Suspense fallback={null}><LoginInner /></Suspense>
}

function LoginInner() {
  const router = useRouter()
  const params = useSearchParams()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [show, setShow] = useState(false)
  const [typing, setTyping] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError(""); setLoading(true)
    const supabase = createClient()
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error || !data.user) { setError("E-mail ou senha incorretos."); setLoading(false); return }
    const { data: prof } = await supabase.from("profiles").select("role").eq("id", data.user.id).maybeSingle()
    const next = params.get("next")
    const target = (prof as any)?.role === "admin" ? "/admin" : next || "/dashboard"
    if (isAdminEmail(email) && !hasValidProof()) { router.push("/2fa?redirect=" + encodeURIComponent(target)); return }
    router.push(target)
    router.refresh()
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      <div className="relative hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-teal-600 via-teal-700 to-emerald-800 text-white overflow-hidden">
        <div className="flex items-center gap-2 text-lg font-semibold z-10"><LayoutDashboard className="size-6" /> Donezo</div>
        <div className="flex items-end justify-center flex-1"><AuthMascot typing={typing} hidden={typing && !show} /></div>
        <p className="text-sm text-white/70 z-10">A gestão completa da sua seus projetos — pets, tutores, agenda, prontuários e IA.</p>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-10" onFocusCapture={() => setTyping(true)} onBlurCapture={() => setTyping(false)}>
        <div className="w-full max-w-[400px] space-y-8">
          <div className="lg:hidden flex items-center justify-center gap-2 text-lg font-semibold"><LayoutDashboard className="size-5 text-teal-600" /> Donezo</div>
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-bold">Bem-vindo de volta!</h1>
            <p className="text-muted-foreground text-sm">Entre para acessar o painel da seu trabalho.</p>
          </div>
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input id="email" type="email" required autoComplete="email" placeholder="voce@clinica.com.br" className="pl-9 h-11" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input id="password" type={show ? "text" : "password"} required autoComplete="current-password" placeholder="••••••••" className="pl-9 pr-9 h-11" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">{show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
              </div>
            </div>
            {error && <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-2.5">{error}</div>}
            <Button type="submit" className="w-full h-11" disabled={loading}>{loading ? "Entrando..." : <>Entrar <ArrowRight className="size-4 ml-1" /></>}</Button>
          </form>
          <p className="text-center text-sm text-muted-foreground">Não tem conta? <Link href="/register" className="text-teal-600 font-medium hover:underline">Criar conta grátis</Link></p>
          <p className="text-center"><Link href="/" className="text-xs text-muted-foreground hover:text-foreground">← Voltar ao site</Link></p>
        </div>
      </div>
    </div>
  )
}
