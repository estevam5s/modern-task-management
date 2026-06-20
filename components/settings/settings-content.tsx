"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useTheme } from "@/components/theme-provider"
import { createClient } from "@/lib/supabase/client"
import { useEffect, useState } from "react"

export function SettingsContent() {
  const { theme, setTheme } = useTheme()
  const [me, setMe] = useState({ full_name: "", email: "" })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  useEffect(() => {
    const db = createClient()
    db.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) return
      const { data: prof } = await db.from("profiles").select("full_name").eq("id", user.id).single()
      setMe({ full_name: prof?.full_name || "", email: user.email || "" })
    })
  }, [])
  async function save() {
    setSaving(true); setSaved(false)
    const db = createClient()
    const { data: { user } } = await db.auth.getUser()
    if (user) await db.from("profiles").update({ full_name: me.full_name }).eq("id", user.id)
    setSaving(false); setSaved(true)
  }
  const initials = (me.full_name || me.email).split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase() || "U"

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <Card className="p-6">
        <h3 className="font-semibold text-lg mb-6">Informações do perfil</h3>
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Avatar className="w-20 h-20">
              <AvatarImage src="/profile.jpg" alt={me.full_name} />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <div>
              <Button variant="outline">Trocar foto</Button>
              <p className="text-xs text-muted-foreground mt-2">JPG, PNG ou GIF. Tamanho máx. 2MB</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nome completo</Label>
              <Input id="name" value={me.full_name} onChange={(e) => setMe({ ...me, full_name: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" value={me.email} disabled />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button className="bg-primary hover:bg-primary/90" onClick={save} disabled={saving}>{saving ? "Salvando…" : "Salvar alterações"}</Button>
            {saved && <span className="text-sm text-teal-600">Salvo!</span>}
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-semibold text-lg mb-6">Notificações</h3>
        <div className="space-y-4">
          {[
            { label: "Notificações por e-mail", description: "Receba e-mails sobre a atividade da sua conta" },
            { label: "Notificações push", description: "Receba notificações push no navegador" },
            { label: "Lembretes de tarefas", description: "Seja lembrado sobre prazos próximos" },
            { label: "Atualizações da equipe", description: "Notificações sobre atividades dos membros" },
          ].map((item, index) => (
            <div
              key={item.label}
              className="flex items-center justify-between py-3 border-b border-border last:border-0"
            >
              <div>
                <p className="font-medium">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
              <Switch defaultChecked={index < 2} />
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-semibold text-lg mb-6">Aparência</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Modo escuro</p>
              <p className="text-sm text-muted-foreground">Ativar tema escuro</p>
            </div>
            <Switch checked={theme === "dark"} onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")} />
          </div>
        </div>
      </Card>
    </div>
  )
}
