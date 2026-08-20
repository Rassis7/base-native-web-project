# Segredos e dados sensíveis

> Consolidado no Épico 17 (MOB-138 a MOB-141) e na **ADR-0012 — Segurança e secrets**.

## Política de secrets (MOB-138)

### O que pode existir no bundle

Apenas dados **públicos** e não sensíveis, embarcados no binário:

- `EXPO_PUBLIC_*` — variáveis públicas de ambiente (o prefixo `EXPO_PUBLIC_` é inlined no
  bundle pelo Expo). Ex.: `EXPO_PUBLIC_API_URL`, `EXPO_PUBLIC_ENV`, `EXPO_PUBLIC_SENTRY_DSN`,
  `EXPO_PUBLIC_POSTHOG_KEY`, `EXPO_PUBLIC_ALGOLIA_APP_ID`.
- Identificadores públicos (app IDs, slugs, bundle identifiers, chaves públicas como Firebase
  config pública).
- `app.config.ts` / `eas.json` podem conter **placeholders** (`PLACEHOLDER_*`) que nunca são
  preenchidos com valores reais no código.

### O que deve permanecer no backend

Nunca devem existir no cliente. Vivem no backend, no servidor de builds (EAS secrets) ou em um
sistema de gerenciamento de secrets:

- Chaves privadas (`.pem`, `.p8`, `.p12`, `.jks`, `.key`, `.mobileprovision`).
- Secrets de assinatura de builds (Android keystore, iOS provisioning).
- Credenciais de banco de dados.
- Tokens administrativos e `SENTRY_AUTH_TOKEN` (usado apenas no servidor de build, via secret EAS).
- Secrets de API internos/acessos de servidor.
- `client_secret` de OAuth (mantido no backend; o app só guarda tokens de sessão).

### Como armazenar sessão no cliente

- **Access token** → memória (Jotai), nunca persistido.
- **Refresh token** → `expo-secure-store` (`@/shared/session/secureStore`), nunca em AsyncStorage
  nem em variáveis de ambiente.

### Exemplos

```bash
# .env.example — APENAS públicos. Nunca coloque secrets aqui.
EXPO_PUBLIC_ENV=preview
EXPO_PUBLIC_API_URL=https://api.staging.example.com
```

```bash
# No servidor de build (EAS) — secrets ficam fora do repo:
# eas secret:create --name SENTRY_AUTH_TOKEN --value ...
# eas secret:create --name ANDROID_KEYSTORE_PASSWORD --value ...
```

## Auditoria de dados sensíveis (MOB-139)

Antes de cada release, audite o repo por dados sensíveis acidentalmente commitados:

- Chaves privadas (`BEGIN ... PRIVATE KEY`, `.pem/.p8/.p12/.jks/.key`).
- Secrets de API, credenciais de banco, tokens administrativos, secrets internos.
- Tokens de provedores (`ghp_`, `sk-`, `AKIA`, `AIza`, `xoxb-`).

Busca rápida (rolagem de confiabilidade, não substitui o scan de CI):

```bash
grep -rniE \
  "BEGIN [A-Z ]*PRIVATE KEY|AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|\bpassword=|\bpostgres(ql)?://[^:]+:[^@]+@" \
  apps/mobile/src apps/mobile/*.ts apps/mobile/eas.json docs \
  --exclude-dir=node_modules --exclude-dir=dist --exclude=package-lock.json
```

> Resultado da auditoria inicial (2026-08-20): **nenhum secret real** encontrado — apenas
> placeholders explícitos (`PLACEHOLDER_*`) e valores de exemplo/teste.

## Proteção contra commit (MOB-140)

- `.gitignore` ignora `*.env`, `*.env.*` locais, certs e chaves (ver [apps/mobile/.gitignore]).
- Não comitar `.env` (somente `.env.example` como modelo público).
- **CI secret scanning** (ver ADR-0013 / `.github/workflows/ci.yml`): rodar `gitleaks` (quando
  disponível) e garantir que nenhum secret de build novo seja committado.

## Logging seguro (MOB-141)

Impedir que logs contenham dados sensíveis:

- Access/refresh tokens.
- Senhas.
- Headers sensíveis.
- Payloads privados.

Todo log de request/response, breadcrumb e evento de observabilidade passa pelo sanitizador
central em `@/shared/observability`:

- `sanitize(value)` — redige recursivamente chaves sensíveis (`token`, `password`, `secret`,
  `api_key`, `client_secret`, etc.).
- `sanitizeHeaders(headers)` — redige headers sensíveis (`authorization`, `cookie`,
  `x-api-key`, etc.).
- `sanitizeUrl(url)` — remove query string, usuário e senha de URLs.

### Helper `safeLog` e guard `isSensitiveValue`

- **`isSensitiveValue(value)`** — detecta se uma string parece um token/secret (ex.: JWT
  `eyJ…`, prefixos `sk-`/`ghp_`/`AKIA`) para bloquear logs mesmo quando a chave não é conhecida.
- **`safeLog(value)`** — serializa `value` com `sanitize` + `JSON.stringify` e registra com
  `console.info`. Use no lugar de `console.log`/`console.info` para dados que possam conter
  inputs ou respostas do backend.

```ts
import { safeLog } from '@/shared/observability';

// ANTES — vaza payload cru para o console
// console.log('response', body);

// DEPOIS — payload sensível é redigido
safeLog('response', body);
```

**Regra:** `console.log`/`console.debug` direto com payloads de backend é proibido quando o
dado pode conter campos sensíveis. Prefira `safeLog`. Em produção, o Sentry já aplica os
sanitizadores em `beforeSend`/`beforeBreadcrumb`; `safeLog` cobre o console.
