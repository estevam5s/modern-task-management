"use client"

import { useEffect, useState, useCallback } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  LayoutDashboard, Users, CreditCard, Layers, LifeBuoy, ScrollText, UserPlus,
  ArrowLeft, LogOut, Menu, Loader2, Trash2, ShieldCheck,
} from "lucide-react"

const db = createClient()
const brl = (v: number) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
const dt = (s?: string | null) => (s ? new Date(s).toLocaleString("pt-BR") : "—")

const MODULES = [
  { slug: "", label: "Visão geral", icon: LayoutDashboard },
  { slug: "usuarios", label: "Usuários", icon: Users },
  { slug: "assinaturas", label: "Assinaturas", icon: CreditCard },
  { slug: "planos", label: "Planos", icon: Layers },
  { slug: "suporte", label: "Suporte", icon: LifeBuoy },
  { slug: "logs", label: "Logs", icon: ScrollText },
]

async function adminPost(action: string, body: any = {}) {
  const r = await fetch("/api/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, ...body }) })
  const j = await r.json(); if (!r.ok) throw new Error(j.error || "Erro"); return j
}

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return <Card><CardContent className="pt-5"><div className="text-sm text-muted-foreground">{label}</div><div className="text-2xl font-bold mt-1">{value}</div>{hint && <div className="text-xs text-muted-foreground mt-1">{hint}</div>}</CardContent></Card>
}

export default function AdminApp() {
  const pathname = usePathname()
  const router = useRouter()
  const slug = pathname.replace(/^\/admin\/?/, "")
  const [open, setOpen] = useState(false)
  const [ready, setReady] = useState(false)

  // guarda: só admin
  useEffect(() => {
    (async () => {
      const { data: { user } } = await db.auth.getUser()
      if (!user) { router.replace("/login?next=/admin"); return }
      const { data: prof } = await db.from("profiles").select("role").eq("id", user.id).single()
      if (prof?.role !== "admin") { router.replace("/dashboard"); return }
      setReady(true)
    })()
  }, [router])

  async function signOut() { await db.auth.signOut(); router.push("/login") }

  if (!ready) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="size-8 animate-spin text-teal-600" /></div>

  return (
    <div className="min-h-screen flex bg-muted/20">
      {/* Sidebar */}
      <aside className={`fixed lg:static z-40 inset-y-0 left-0 w-64 bg-background border-r flex flex-col transition-transform ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="h-16 flex items-center gap-2 px-4 border-b font-bold">
          <span className="flex size-8 items-center justify-center rounded-lg bg-teal-600 text-white"><LayoutDashboard className="size-4" /></span>
          Donezo <Badge variant="secondary" className="ml-auto">Admin</Badge>
        </div>
        <nav className="flex-1 overflow-y-auto p-2 space-y-0.5">
          {MODULES.map((m) => {
            const href = `/admin${m.slug ? "/" + m.slug : ""}`
            const active = slug === m.slug
            return (
              <Link key={m.slug} href={href} onClick={() => setOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium ${active ? "bg-teal-600 text-white" : "text-muted-foreground hover:bg-accent"}`}>
                <m.icon className="size-4" /> {m.label}
              </Link>
            )
          })}
        </nav>
        <div className="p-2 border-t space-y-0.5">
          <Link href="/dashboard" className="flex items-center gap-2.5 px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-accent"><ArrowLeft className="size-4" /> Voltar ao painel</Link>
          <button onClick={signOut} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-accent"><LogOut className="size-4" /> Sair</button>
        </div>
      </aside>
      {open && <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Conteúdo */}
      <div className="flex-1 min-w-0">
        <header className="h-16 border-b bg-background flex items-center gap-3 px-4 lg:px-8 sticky top-0 z-20">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(true)}><Menu className="size-5" /></Button>
          <h1 className="font-semibold capitalize">{MODULES.find((m) => m.slug === slug)?.label || "Admin"}</h1>
        </header>
        <main className="p-4 lg:p-8 max-w-6xl">
          {slug === "" && <Overview />}
          {slug === "usuarios" && <Usuarios />}
          {slug === "assinaturas" && <Assinaturas />}
          {slug === "planos" && <Planos />}
          {slug === "suporte" && <Suporte />}
          {slug === "logs" && <Logs />}
        </main>
      </div>
    </div>
  )
}

function Overview() {
  const [s, setS] = useState({ users: 0, subs: 0, open: 0 })
  const [recent, setRecent] = useState<any[]>([])
  useEffect(() => {
    (async () => {
      const [{ count: users }, { count: subs }, { count: open }] = await Promise.all([
        db.from("profiles").select("id", { count: "exact", head: true }),
        db.from("subscriptions").select("id", { count: "exact", head: true }).in("status", ["active", "trialing"]),
        db.from("support_messages").select("id", { count: "exact", head: true }).eq("status", "open"),
      ])
      setS({ users: users || 0, subs: subs || 0, open: open || 0 })
      const { data } = await db.from("profiles").select("email,full_name,plan_slug,created_at").order("created_at", { ascending: false }).limit(8)
      setRecent(data || [])
    })()
  }, [])
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Stat label="Usuários" value={String(s.users)} />
        <Stat label="Assinaturas ativas" value={String(s.subs)} />
        <Stat label="Suporte em aberto" value={String(s.open)} />
      </div>
      <Card>
        <CardHeader><CardTitle className="text-base">Cadastros recentes</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {recent.map((u, i) => (
            <div key={i} className="flex items-center justify-between text-sm border-b last:border-0 py-2">
              <div><div className="font-medium">{u.full_name || "—"}</div><div className="text-muted-foreground text-xs">{u.email}</div></div>
              <div className="text-right"><Badge variant="secondary" className="capitalize">{u.plan_slug}</Badge><div className="text-xs text-muted-foreground mt-1">{dt(u.created_at)}</div></div>
            </div>
          ))}
          {recent.length === 0 && <p className="text-sm text-muted-foreground">Nenhum cadastro ainda.</p>}
        </CardContent>
      </Card>
    </div>
  )
}

function Usuarios() {
  const [users, setUsers] = useState<any[]>([])
  const [plans, setPlans] = useState<any[]>([])
  const [msg, setMsg] = useState("")
  const [busy, setBusy] = useState<string | null>(null)
  const [form, setForm] = useState({ email: "", password: "", full_name: "", plan: "inicial", make_admin: false })

  const load = useCallback(async () => {
    const [{ data: u }, { data: p }] = await Promise.all([
      db.from("profiles").select("id,email,full_name,role,plan_slug,created_at").order("created_at", { ascending: false }),
      db.from("plans").select("slug,name").order("sort_order"),
    ])
    setUsers(u || []); setPlans(p || [])
  }, [])
  useEffect(() => { load() }, [load])

  async function act(fn: () => Promise<any>, key: string) {
    setBusy(key); setMsg("")
    try { await fn(); await load(); setMsg("Feito.") } catch (e: any) { setMsg(e.message) } finally { setBusy(null) }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle className="text-base flex items-center gap-2"><UserPlus className="size-4" /> Criar usuário</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Input placeholder="E-mail" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input placeholder="Senha" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <Input placeholder="Nome completo" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
          <select className="border rounded-md px-3 h-9 text-sm bg-background" value={form.plan} onChange={(e) => setForm({ ...form, plan: e.target.value })}>
            {plans.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
          </select>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.make_admin} onChange={(e) => setForm({ ...form, make_admin: e.target.checked })} /> Tornar admin</label>
          <Button className="bg-teal-600 hover:bg-teal-700" disabled={busy === "create"} onClick={() => act(() => adminPost("create_user", form), "create")}>
            {busy === "create" ? <Loader2 className="size-4 animate-spin" /> : "Criar"}
          </Button>
        </CardContent>
      </Card>

      {msg && <p className="text-sm text-teal-700">{msg}</p>}

      <Card>
        <CardHeader><CardTitle className="text-base">Usuários ({users.length})</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {users.map((u) => (
            <div key={u.id} className="flex flex-wrap items-center justify-between gap-3 border-b last:border-0 py-3">
              <div className="min-w-0">
                <div className="font-medium flex items-center gap-2">{u.full_name || u.email}{u.role === "admin" && <Badge className="bg-teal-600"><ShieldCheck className="size-3 mr-1" />admin</Badge>}</div>
                <div className="text-xs text-muted-foreground">{u.email} · {dt(u.created_at)}</div>
              </div>
              <div className="flex items-center gap-2">
                <select className="border rounded-md px-2 h-8 text-sm bg-background capitalize" value={u.plan_slug || "inicial"}
                  onChange={(e) => act(() => adminPost("set_plan", { user_id: u.id, plan: e.target.value }), u.id)}>
                  {plans.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
                </select>
                <Button variant="ghost" size="icon" className="text-destructive" disabled={busy === u.id}
                  onClick={() => { if (confirm("Excluir este usuário?")) act(() => adminPost("delete_user", { user_id: u.id }), u.id) }}>
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

function Assinaturas() {
  const [subs, setSubs] = useState<any[]>([])
  useEffect(() => { db.from("subscriptions").select("*").order("updated_at", { ascending: false }).then(({ data }) => setSubs(data || [])) }, [])
  return (
    <Card>
      <CardHeader><CardTitle className="text-base">Assinaturas ({subs.length})</CardTitle></CardHeader>
      <CardContent className="space-y-2">
        {subs.map((s) => (
          <div key={s.id} className="flex flex-wrap items-center justify-between gap-2 border-b last:border-0 py-2 text-sm">
            <span className="font-mono text-xs text-muted-foreground">{s.user_id?.slice(0, 8)}…</span>
            <Badge variant="secondary" className="capitalize">{s.plan_slug}</Badge>
            <Badge variant={["active", "trialing"].includes(s.status) ? "default" : "secondary"}>{s.status}</Badge>
            <span className="text-muted-foreground">{s.billing_cycle}</span>
            <span className="text-muted-foreground text-xs">{s.current_period_end ? `até ${dt(s.current_period_end)}` : ""}</span>
          </div>
        ))}
        {subs.length === 0 && <p className="text-sm text-muted-foreground">Nenhuma assinatura.</p>}
      </CardContent>
    </Card>
  )
}

function Planos() {
  const [plans, setPlans] = useState<any[]>([])
  useEffect(() => { db.from("plans").select("*").order("sort_order").then(({ data }) => setPlans(data || [])) }, [])
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {plans.map((p) => (
        <Card key={p.slug} className={p.highlight ? "border-teal-600 border-2" : ""}>
          <CardHeader><CardTitle className="text-base">{p.name}</CardTitle><p className="text-xs text-muted-foreground">{p.description}</p></CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{p.billing_type === "free" ? "Grátis" : brl(p.monthly_price)}<span className="text-sm text-muted-foreground font-normal">{p.billing_type !== "free" && "/mês"}</span></div>
            <div className="text-xs text-muted-foreground mt-1">Anual: {p.billing_type === "free" ? "—" : brl(p.yearly_price)}</div>
            <ul className="mt-3 space-y-1 text-xs text-muted-foreground">{(p.features || []).slice(0, 6).map((f: string, i: number) => <li key={i}>• {f}</li>)}</ul>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function Suporte() {
  const [items, setItems] = useState<any[]>([])
  const [reply, setReply] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState<string | null>(null)
  const load = useCallback(() => db.from("support_messages").select("*").order("created_at", { ascending: false }).then(({ data }) => setItems(data || [])), [])
  useEffect(() => { load() }, [load])

  async function send(id: string, resolve: boolean) {
    setBusy(id)
    try { await adminPost("reply_support", { id, reply: reply[id] || "", resolve }); await load() } catch (e: any) { alert(e.message) } finally { setBusy(null) }
  }
  return (
    <div className="space-y-3">
      {items.map((m) => (
        <Card key={m.id}>
          <CardContent className="pt-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-medium text-sm">{m.subject || "Mensagem"}</span>
              <Badge variant={m.status === "open" ? "default" : "secondary"}>{m.status}</Badge>
            </div>
            <p className="text-sm text-muted-foreground">{m.message}</p>
            {m.admin_reply && <p className="text-sm bg-muted rounded p-2"><strong>Resposta:</strong> {m.admin_reply}</p>}
            <Textarea placeholder="Responder…" value={reply[m.id] || ""} onChange={(e) => setReply({ ...reply, [m.id]: e.target.value })} rows={2} />
            <div className="flex gap-2">
              <Button size="sm" className="bg-teal-600 hover:bg-teal-700" disabled={busy === m.id} onClick={() => send(m.id, false)}>Responder</Button>
              <Button size="sm" variant="outline" disabled={busy === m.id} onClick={() => send(m.id, true)}>Responder e resolver</Button>
            </div>
          </CardContent>
        </Card>
      ))}
      {items.length === 0 && <p className="text-sm text-muted-foreground">Nenhuma mensagem de suporte.</p>}
    </div>
  )
}

function Logs() {
  const [logs, setLogs] = useState<any[]>([])
  useEffect(() => { db.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(100).then(({ data }) => setLogs(data || [])) }, [])
  return (
    <Card>
      <CardHeader><CardTitle className="text-base">Logs de auditoria</CardTitle></CardHeader>
      <CardContent className="space-y-1">
        {logs.map((l) => (
          <div key={l.id} className="flex flex-wrap items-center gap-2 text-xs border-b last:border-0 py-2">
            <Badge variant={l.level === "warn" ? "destructive" : "secondary"}>{l.action}</Badge>
            <span className="text-muted-foreground">{l.actor_email || l.actor}</span>
            <span className="text-muted-foreground">→ {l.target || "—"}</span>
            <span className="text-muted-foreground ml-auto">{dt(l.created_at)}</span>
          </div>
        ))}
        {logs.length === 0 && <p className="text-sm text-muted-foreground">Sem logs.</p>}
      </CardContent>
    </Card>
  )
}
