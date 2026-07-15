<div align="center">

<img src="public/brand-logo.png" alt="Donezo" width="130" />

# Donezo — Gestão de Tarefas e Projetos

**Projetos, tarefas, calendário, equipe e relatórios num só lugar — um gerenciador de tarefas limpo e produtivo, com onboarding, planos e billing.**

O **Donezo** reúne **projetos, tarefas, calendário, equipe e relatórios** em uma plataforma enxuta e agradável de usar. Foca na produtividade do dia a dia com um fluxo simples (do onboarding ao dashboard), autenticação, planos pagos e painel administrativo.

🔗 **Produção:** [gerenciamento-tarefas-ten.vercel.app](https://gerenciamento-tarefas-ten.vercel.app)

<br/>

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind_CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Radix_UI](https://img.shields.io/badge/Radix_UI-161618?style=for-the-badge&logo=radixui&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white)
![Deploy_Vercel](https://img.shields.io/badge/Deploy_Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

---

## 🎯 O que é o Donezo

Um **gerenciador de tarefas** direto ao ponto: crie tarefas, organize por projeto, veja no calendário, colabore com o time e acompanhe indicadores — sem a complexidade de ferramentas pesadas.

## 👥 Para quem serve

- **Pequenos times** que querem organizar o trabalho.
- **Profissionais** que precisam de tarefas + calendário.
- Quem busca um app de produtividade **simples e bonito**.

## ✨ Funcionalidades

- **Tarefas** — criação e acompanhamento (`/tasks`)
- **Calendário** — prazos e eventos (`/calendar`)
- **Equipe** — colaboração (`/team`)
- **Dashboard** — visão geral e analytics (`/dashboard`, `/analytics`)
- **Onboarding** — primeira configuração (`/onboarding`)
- **Conta e billing** — (`/account`, `/billing`)
- **Suporte e ajuda** — (`/support`, `/help`)
- **Admin** — gestão da plataforma (`/admin`)

## 💳 Billing (Stripe)

`/api/checkout` → `/api/webhook` (assinado) → `/api/portal`.

## 🧰 Stack tecnológica

- **Next.js** (App Router) · **React** · **TypeScript**
- **Tailwind CSS** + **Radix UI** (design system completo)
- **Supabase** (Postgres, Auth, RLS)
- **Stripe** (assinaturas)
- **Vercel** (deploy)

## 🧭 Rotas principais

- **Público**: `/`, `/login`, `/register`, `/2fa`
- **App**: `/dashboard`, `/tasks`, `/calendar`, `/team`, `/analytics`, `/account`, `/settings`, `/billing`, `/onboarding`, `/support`, `/help`, `/logout`
- **Admin**: `/admin`
- **API**: `/api/checkout`, `/api/subscription`, `/api/portal`, `/api/plans`, `/api/webhook`, `/api/admin`

## 🔐 Variáveis de ambiente

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

## ▶️ Como rodar localmente

```bash
npm install\ncp .env.example .env.local   # preencha as variáveis\nnpm run dev
```

## 📜 Scripts

| Script | Ação |\n|---|---|\n| `npm run dev` | desenvolvimento |\n| `npm run build` | build de produção |\n| `npm run start` | sobe o build |\n| `npm run lint` | lint |

## 🛡️ Segurança

- Autenticação e isolamento de dados por conta (RLS no Supabase).\n- Webhooks de pagamento assinados; chave `service_role` restrita ao servidor.\n- 2FA quando disponível e boas práticas de headers/CSP.

## 🗺️ Roadmap

- Quadro Kanban com drag-and-drop
- Automação de recorrência de tarefas
- Notificações e lembretes
- Integração com calendário externo

## 📄 Licença

Projeto proprietário. Todos os direitos reservados ao autor.

---

<div align="center">
Feito com ❤ · <a href="https://gerenciamento-tarefas-ten.vercel.app">gerenciamento-tarefas-ten.vercel.app</a>
</div>
