"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Check, Star } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface Plan {
  slug: string; name: string; description: string; billing_type: string
  monthly_price: number; yearly_price: number; highlight: boolean; sort_order: number; cta: string; features: string[]
}
const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 })

export function PricingSection() {
  const [plans, setPlans] = useState<Plan[]>([])
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly")

  useEffect(() => {
    createClient().from("plans").select("*").order("sort_order").then(({ data }) => setPlans((data || []) as Plan[]))
  }, [])

  return (
    <div>
      <div className="flex items-center justify-center gap-3 mb-8">
        <span className={cycle === "monthly" ? "font-semibold" : "text-muted-foreground"}>Mensal</span>
        <button onClick={() => setCycle(cycle === "monthly" ? "yearly" : "monthly")} className="relative w-14 h-7 rounded-full bg-primary/20" aria-label="Alternar ciclo">
          <span className={`absolute top-1 left-1 size-5 rounded-full bg-primary transition-transform ${cycle === "yearly" ? "translate-x-7" : ""}`} />
        </button>
        <span className={cycle === "yearly" ? "font-semibold" : "text-muted-foreground"}>Anual <Badge variant="secondary" className="ml-1">2 meses grátis</Badge></span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 max-w-6xl mx-auto">
        {plans.map((p) => {
          const price = p.billing_type === "free" ? 0 : cycle === "yearly" ? p.yearly_price : p.monthly_price
          return (
            <div key={p.slug} className={`relative flex flex-col rounded-2xl border bg-card p-6 ${p.highlight ? "border-primary border-2 shadow-lg" : ""}`}>
              {p.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2"><Badge className="gap-1"><Star className="size-3" /> Mais popular</Badge></div>}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="text-sm text-muted-foreground mt-1 min-h-[40px]">{p.description}</p>
              <div className="mt-3 mb-5">
                <span className="text-3xl font-bold">{p.billing_type === "free" ? "Grátis" : fmt(price)}</span>
                {p.billing_type !== "free" && <span className="text-muted-foreground">/{cycle === "yearly" ? "ano" : "mês"}</span>}
              </div>
              <ul className="space-y-2 text-sm flex-1 mb-6">
                {(p.features || []).map((f, i) => <li key={i} className="flex items-start gap-2"><Check className="size-4 text-primary shrink-0 mt-0.5" /><span>{f}</span></li>)}
              </ul>
              <Link href="/register"><Button className="w-full" variant={p.highlight ? "default" : "outline"}>{p.cta || "Assinar"}</Button></Link>
            </div>
          )
        })}
        {plans.length === 0 && <p className="text-muted-foreground text-center col-span-full">Carregando planos…</p>}
      </div>
    </div>
  )
}
