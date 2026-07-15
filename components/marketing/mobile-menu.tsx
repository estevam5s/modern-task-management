"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { LayoutDashboard, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const LINKS = [
  { href: "#recursos", label: "Recursos" },
  { href: "#precos", label: "Preços" },
  { href: "/sobre", label: "Sobre" },
]

// Menu hamburguer FULL-SCREEN para o mobile (ocupa a tela toda).
export function MobileMenu() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [open])

  const close = () => setOpen(false)

  return (
    <div className="md:hidden">
      <Button variant="ghost" size="icon" aria-label="Abrir menu" onClick={() => setOpen(true)}>
        <Menu className="size-5" />
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex min-h-dvh w-full flex-col bg-background px-6 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" onClick={close} className="flex items-center gap-2 text-lg font-bold">
              <img src="/brand-logo.png" alt="Donezo" className="size-8 rounded-lg object-contain" />
              Donezo
            </Link>
            <Button variant="ghost" size="icon" className="size-12" aria-label="Fechar menu" onClick={close}>
              <X className="size-8" strokeWidth={2.5} />
            </Button>
          </div>

          <div className="flex flex-1 flex-col justify-between pb-8 pt-14">
            <nav className="flex flex-col gap-8">
              {LINKS.map((l) => (
                <Link key={l.href} href={l.href} onClick={close} className="text-4xl font-semibold leading-none transition-opacity hover:opacity-70">
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-3">
              <Link href="/login" onClick={close}>
                <Button variant="outline" size="lg" className="h-14 w-full rounded-2xl text-lg">Entrar</Button>
              </Link>
              <Link href="/register" onClick={close}>
                <Button size="lg" className="h-16 w-full rounded-2xl text-xl">Criar conta grátis</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
