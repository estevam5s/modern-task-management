import Link from "next/link"
import { FeedbackWidget } from "@/components/feedback-widget"
import { CheckCircle2, LayoutDashboard, Calendar, Users, BarChart3, Zap, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PricingSection } from "@/components/marketing/pricing-section"
import { MobileMenu } from "@/components/marketing/mobile-menu"

const FEATURES = [
  { icon: LayoutDashboard, title: "Projetos e tarefas", text: "Organize tudo em projetos, listas e quadros com prioridades e prazos." },
  { icon: Calendar, title: "Calendário", text: "Visualize seus prazos e compromissos em um calendário integrado." },
  { icon: Users, title: "Equipe", text: "Convide membros, atribua tarefas e acompanhe o trabalho do time." },
  { icon: BarChart3, title: "Relatórios", text: "Analytics de produtividade, progresso e desempenho por projeto." },
  { icon: Zap, title: "Automações", text: "Automatize tarefas repetitivas e ganhe tempo no dia a dia." },
  { icon: CheckCircle2, title: "Foco no que importa", text: "Lembretes, dependências e visão clara do que fazer agora." },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <img src="/brand-logo.png" alt="Donezo" className="size-8 rounded-lg object-contain" />
            Donezo
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#recursos" className="hover:text-foreground">Recursos</a>
            <a href="#precos" className="hover:text-foreground">Preços</a>
            <Link href="/sobre" className="hover:text-foreground">Sobre</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login" className="hidden md:inline-flex"><Button variant="ghost" size="sm">Entrar</Button></Link>
            <Link href="/register" className="hidden md:inline-flex"><Button size="sm">Criar conta grátis</Button></Link>
            <MobileMenu />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-20 md:py-28 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
          <Zap className="size-4" /> Produtividade para você e seu time
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-3xl mx-auto text-balance">
          Planeje, priorize e conclua suas tarefas com facilidade
        </h1>
        <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">
          Donezo reúne projetos, tarefas, calendário, equipe e relatórios em um só lugar.
          Comece grátis — sem cartão de crédito.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/register"><Button size="lg" className="gap-2">Começar grátis <ArrowRight className="size-4" /></Button></Link>
          <a href="#precos"><Button size="lg" variant="outline">Ver planos</Button></a>
        </div>
      </section>

      {/* Recursos */}
      <section id="recursos" className="container mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">Tudo o que você precisa para entregar mais</h2>
          <p className="text-muted-foreground mt-2">Uma plataforma completa de gestão de tarefas e projetos.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-xl border bg-card p-6 transition-shadow hover:shadow-md">
              <div className="size-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4"><f.icon className="size-5" /></div>
              <h3 className="font-semibold text-lg mb-1">{f.title}</h3>
              <p className="text-muted-foreground text-sm">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Preços */}
      <section id="precos" className="container mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">Planos e preços</h2>
          <p className="text-muted-foreground mt-2">Comece grátis e faça upgrade quando precisar. Anual com 2 meses grátis.</p>
        </div>
        <PricingSection />
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16">
        <div className="rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground p-10 md:p-14 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Pronto para organizar seus projetos?</h2>
          <p className="opacity-90 mb-6 max-w-xl mx-auto">Crie sua conta gratuita em segundos.</p>
          <Link href="/register"><Button size="lg" variant="secondary">Criar conta gratuita</Button></Link>
        </div>
      </section>

      <footer className="border-t">
        <div className="container mx-auto px-4 py-10">
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4 text-sm">
            <div className="space-y-3">
              <span className="font-bold text-base">Donezo</span>
              <p className="text-muted-foreground">Gestão de tarefas e projetos: quadros, calendário, equipe e analytics.</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Produto</h3>
              <ul className="space-y-1.5 text-muted-foreground">
                <li><a href="#recursos" className="hover:text-foreground">Recursos</a></li>
                <li><a href="#precos" className="hover:text-foreground">Preços</a></li>
                <li><Link href="/sobre" className="hover:text-foreground">Sobre</Link></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Conta</h3>
              <ul className="space-y-1.5 text-muted-foreground">
                <li><Link href="/login" className="hover:text-foreground">Entrar</Link></li>
                <li><Link href="/register" className="hover:text-foreground">Criar conta</Link></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Legal</h3>
              <ul className="space-y-1.5 text-muted-foreground">
                <li><Link href="/privacidade" className="hover:text-foreground">Política de Privacidade</Link></li>
                <li><Link href="/termos" className="hover:text-foreground">Termos de Uso</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t flex flex-col items-center gap-3 text-xs text-muted-foreground">
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-1.5"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>SSL Secured</span>
              <span className="inline-flex items-center gap-1.5"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>Pagamento seguro via Stripe</span>
              <span className="inline-flex items-center gap-1.5"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12l2 2 4-4"/><path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9c1.66 0 3.22.45 4.56 1.24"/></svg>LGPD Compliant</span>
            </div>
            <span>© {new Date().getFullYear()} Donezo — Gestão de Tarefas. Todos os direitos reservados.</span>
          </div>
        </div>
      </footer>
      <FeedbackWidget />
    </div>
  )
}
