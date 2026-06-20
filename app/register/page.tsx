"use client"
export const dynamic = "force-dynamic"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, LayoutDashboard } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import AuthMascot from "@/components/auth-mascot"

const SOURCES = ["Google", "Instagram", "Indicação de colega", "YouTube", "LinkedIn", "Anúncio", "Outro"]

function strength(pw: string) {
  let s = 0
  if (pw.length >= 8) s++
  if (pw.length >= 12) s++
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++
  if (/[0-9]/.test(pw)) s++
  if (/[^a-zA-Z0-9]/.test(pw)) s++
  return Math.min(s, 4)
}
const LABEL = ["Muito fraca", "Fraca", "Média", "Forte", "Muito forte"]
const COLOR = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-lime-500", "bg-green-600"]

export default function RegisterPage() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [source, setSource] = useState("")
  const [show, setShow] = useState(false)
  const [typing, setTyping] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const pwScore = strength(password)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    if (name.trim().length < 2) return setError("Informe seu nome completo.")
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("E-mail inválido.")
    if (pwScore < 2) return setError("Senha muito fraca. Use 8+ caracteres com letras, números e símbolos.")
    if (password !== confirm) return setError("As senhas não coincidem.")
    setLoading(true)

    // pré-checagem: e-mail real, já existente e limite por IP
    const check = await fetch("/api/signup-check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) }).then((r) => r.json()).catch(() => ({ ok: true }))
    if (check && check.ok === false) { setError(check.message || "Não foi possível criar a conta."); setLoading(false); return }

    const supabase = createClient()
    const { data, error } = await supabase.auth.signUp({
      email, password,
      options: { emailRedirectTo: `${window.location.origin}/onboarding`, data: { full_name: name, referral_source: source || null } },
    })
    if (error || !data.user) { setError(error?.message || "Erro ao criar conta."); setLoading(false); return }
    fetch("/api/signup-check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, mode: "log" }) }).catch(() => {})
    router.push("/onboarding")
    router.refresh()
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      <div className="relative hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-teal-600 via-teal-700 to-emerald-800 text-white overflow-hidden">
        <div className="flex items-center gap-2 text-lg font-semibold z-10"><LayoutDashboard className="size-6" /> Donezo</div>
        <div className="flex items-end justify-center flex-1"><AuthMascot typing={typing} hidden={typing && !show} /></div>
        <p className="text-sm text-white/70 z-10">Comece grátis. Organize seu trabalho em minutos — sem cartão de crédito.</p>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-10" onFocusCapture={() => setTyping(true)} onBlurCapture={() => setTyping(false)}>
        <div className="w-full max-w-[400px] space-y-6">
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-bold">Criar conta gratuita</h1>
            <p className="text-muted-foreground text-sm">Comece a organizar sua rotina sem custo.</p>
          </div>
          <form onSubmit={submit} className="space-y-3.5">
            <div className="space-y-1.5">
              <Label htmlFor="name">Nome completo</Label>
              <div className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input id="name" required className="pl-9 h-11" placeholder="Dra. Ana Silva" value={name} onChange={(e) => setName(e.target.value)} /></div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">E-mail</Label>
              <div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input id="email" type="email" required className="pl-9 h-11" placeholder="voce@clinica.com.br" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Senha</Label>
              <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input id="password" type={show ? "text" : "password"} required className="pl-9 pr-9 h-11" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">{show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
              </div>
              {password && (
                <div className="space-y-1">
                  <div className="flex gap-1">{[0, 1, 2, 3].map((i) => <div key={i} className={`h-1.5 flex-1 rounded-full ${i < pwScore ? COLOR[pwScore] : "bg-muted"}`} />)}</div>
                  <p className="text-xs text-muted-foreground">{LABEL[pwScore]}</p>
                </div>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="confirm">Confirmar senha</Label>
              <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input id="confirm" type={show ? "text" : "password"} required className="pl-9 h-11" placeholder="••••••••" value={confirm} onChange={(e) => setConfirm(e.target.value)} /></div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="source">Onde você nos encontrou?</Label>
              <select id="source" className="w-full h-11 rounded-md border border-input bg-background px-3 text-sm" value={source} onChange={(e) => setSource(e.target.value)}>
                <option value="">Selecione (opcional)</option>
                {SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            {error && <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-2.5">{error}</div>}
            <Button type="submit" className="w-full h-11" disabled={loading}>{loading ? "Criando conta..." : <>Criar conta grátis <ArrowRight className="size-4 ml-1" /></>}</Button>
            <p className="text-xs text-muted-foreground text-center">Ao criar a conta você concorda com os Termos de Uso e a Política de Privacidade.</p>
          </form>
          <p className="text-center text-sm text-muted-foreground">Já tem conta? <Link href="/login" className="text-teal-600 font-medium hover:underline">Entrar</Link></p>
        </div>
      </div>
    </div>
  )
}
