# ADR-0012 — Segurança e secrets

- **Status:** Aceita
- **Data:** 2026-08-20
- **Relacionada:** [ADR-0001 — Arquitetura Base da Plataforma Mobile](ADR-0001-arquitetura-base-plataforma-mobile.md)
- **Backlog:** [Épico 17 — Segurança e secrets](../backlog/mobile/17-seguranca-secrets.md)

## Contexto

O app é um binário distribuível: tudo embarcado no bundle é público. Sem política explícita,
há risco de commitar/embarcar secrets (chaves privadas, credenciais de banco, tokens de
assinatura, `SENTRY_AUTH_TOKEN`) ou de vazar dados sensíveis em logs (access/refresh tokens,
senhas, headers, payloads).

## Decisão

### MOB-138 — Política de secrets

- **Público (pode ir no bundle):** apenas `EXPO_PUBLIC_*` e identificadores públicos; nunca
  secrets. `app.config.ts`/`eas.json` contêm apenas placeholders `PLACEHOLDER_*`.
- **Backend/server de build:** chaves privadas, credenciais de banco, tokens administrativos,
  `SENTRY_AUTH_TOKEN` e `client_secret` (via EAS secrets).
- **Sessão no cliente:** access token em memória (Jotai); refresh token em
  `expo-secure-store` (`@/shared/session/secureStore`), nunca em AsyncStorage ou env.

### MOB-139 — Auditoria de dados sensíveis

- Busca periódica por chaves privadas, secrets de API, credenciais de banco, tokens
  administrativos e secrets internos (comando documentado em `docs/architecture/secrets.md`).
- Auditoria inicial (2026-08-20): **limpa** — apenas placeholders/valores de exemplo.

### MOB-140 — Proteção contra commit

- `.gitignore` ignora `.env`, `.env.*` (mantendo `.env.example`), certs, keystores e chaves.
- CI roda **secret scanning** (gitleaks) e valida ausência de secrets committados
  (ver ADR-0013 / `.github/workflows/ci.yml`).

### MOB-141 — Logging seguro

- Centralizado em `@/shared/observability`: `sanitize`, `sanitizeHeaders`, `sanitizeUrl`.
- Novo helper **`safeLog`** + guard **`isSensitiveValue`**: redige chaves sensíveis e strings
  que parecem tokens (JWT, `sk-`/`ghp_`/`AKIA`/`AIza`) antes de `console.info`.

## Alternativas consideradas

- Não criar política (risco aceito) — rejeitado.
- Guardar refresh token em AsyncStorage — rejeitado (menos seguro que SecureStore).
- Logging cru via `console.log` — rejeitado (vaza payloads).

## Consequências

Menor risco de exposição de secrets e vazamento em logs, em troca de disciplina de auditoria,
manutenção do `safeLog`/`isSensitiveValue` e dependência do secret scanning em CI.

## Questões resolvidas

- fronteira público/back-end para secrets;
- armazenamento seguro de tokens de sessão;
- proteções de commit + scanning em CI;
- política única de logging sanitizado.
