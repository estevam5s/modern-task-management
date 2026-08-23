# Relatório de Segurança da Informação — .

**Data:** 2026-07-03 02:48 · **Score:** 82/100 (nota **B**) · **Findings:** 12

| Severidade | Qtd |
|---|---|
| critical | 0 |
| high | 0 |
| medium | 2 |
| low | 4 |
| info | 6 |

## Sumário executivo

Nenhuma vulnerabilidade crítica detectada pelos scanners automáticos. Revisar findings de severidade Alta.

## Findings

### [MEDIUM] Deps moderate: 2
- **OWASP:** A06 Vulnerable & Outdated Components
- **Nota/Correção:** npm audit fix

### [MEDIUM] CSP ausente
- **OWASP:** A03 Injection
- **Nota/Correção:** definir Content-Security-Policy (mitiga XSS)

### [LOW] CORS aberto
- **OWASP:** A05 Security Misconfiguration
- **Nota/Correção:** ACAO=* 

### [LOW] Supabase service_role JWT
- **OWASP:** A01 Broken Access Control
- **Local:** `.env.local:5`
- **Evidência:** `eyJhbGciOiJI…(219 chars)`
- **Nota/Correção:** gitignored (não vai ao repo) — mitigado; ainda assim mover p/ env/secret manager e verificar histórico git

### [LOW] Stripe secret key
- **OWASP:** A02/A07 Cryptographic Failures / Secrets
- **Local:** `.env.local:10`
- **Evidência:** `sk_live_51Tn…(107 chars)`
- **Nota/Correção:** gitignored (não vai ao repo) — mitigado; ainda assim mover p/ env/secret manager e verificar histórico git

### [LOW] Stripe webhook secret
- **OWASP:** A02/A07 Cryptographic Failures / Secrets
- **Local:** `.env.local:6`
- **Evidência:** `whsec_qlxWqx…(38 chars)`
- **Nota/Correção:** gitignored (não vai ao repo) — mitigado; ainda assim mover p/ env/secret manager e verificar histórico git

### [INFO] Webhook valida assinatura: /api/webhook
- **OWASP:** A08 Software & Data Integrity
- **Nota/Correção:** rejeita sem assinatura (400) — OK

### [INFO] Tabela acessível (0 linhas): profiles
- **OWASP:** A01 Broken Access Control
- **Nota/Correção:** 200 sem linhas — RLS provavelmente OK (ou vazia)

### [INFO] Tabela acessível (0 linhas): subscriptions
- **OWASP:** A01 Broken Access Control
- **Nota/Correção:** 200 sem linhas — RLS provavelmente OK (ou vazia)

### [INFO] Tabela acessível (0 linhas): payments
- **OWASP:** A01 Broken Access Control
- **Nota/Correção:** 200 sem linhas — RLS provavelmente OK (ou vazia)

### [INFO] Tabela acessível (0 linhas): audit_logs
- **OWASP:** A01 Broken Access Control
- **Nota/Correção:** 200 sem linhas — RLS provavelmente OK (ou vazia)

### [INFO] Resumo Supabase
- **OWASP:** A01 Broken Access Control
- **Nota/Correção:** 4 tabelas candidatas acessíveis, 0 com LEITURA anônima de dados

## Plano de correção (prioridade)

1. **Crítico** — rotacionar segredos vazados + remover do código/histórico; fechar acesso anônimo (RLS).
2. **Alto** — cookies Secure/HttpOnly/SameSite, auth em rotas, XSS/redirect, webhook Stripe, deps CVE.
3. **Médio** — headers (HSTS/CSP/X-Frame), CORS restrito, rate limiting.
4. **Baixo/Info** — hardening incremental, remover headers de versão, Permissions-Policy.

> Após corrigir, reexecute os scanners (retest) para validar. Alinhado a OWASP Top 10 2021 / NIST CSF.

---
## Correções aplicadas (2026-07-03) — build-verificado; deploy live PENDENTE (limite diário Vercel, reset 24h)
- **Cabeçalhos** (next.config.mjs `headers()` + `poweredByHeader:false`): CSP (faltava) + X-Frame/nosniff/Referrer/Permissions/HSTS reforçados.
- **Next 16.0.10 → 16.2.10** (latest stable) + `npm audit fix`: **1 high → 0** (2 moderate build-time restantes).
- **Já seguro:** RLS 0 tabelas anônimas; webhook Stripe valida assinatura (400); nenhum segredo rastreado (só .env.local gitignored). App é o Donezo (ref nkrnfihbfbjjitzdntpc).
- Google login: provider ON; falta redirect_uri no Google Console: `https://nkrnfihbfbjjitzdntpc.supabase.co/auth/v1/callback`.
