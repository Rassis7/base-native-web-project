# PLAN — Migração da API de origem para `apps/api` + reestruturação de documentação

> Data: 2026-08-21 · Modo: build
> Origem da API: repositório externo de origem (manter **intacto**)
> Destino: `apps/api` no monorepo `/Users/romuloassis/www/base-native-web-project`

---

## 1. Contexto e objetivo

Trazer a API (Fastify 5 + Zod 4 + Prisma + Redis + Argon2) do repositório de origem para
`apps/api` deste monorepo, enquadrando-a na arquitetura do projeto (ADR-0014). A API de origem
está "crua" e foi iniciada para outro projeto; ela já segue uma estrutura modular limpa
(Fastify, plugins, módulos `auth`/`users`, `shared`) que casa com a filosofia do monorepo.

### Estado atual do monorepo destino
- Monorepo **React Native** (Expo SDK 57, RN 0.86) com apenas `apps/mobile` existente.
- **Não há** root `package.json` nem npm workspaces — cada app é auto-contido (próprio
  `package.json` + `package-lock.json`).
- `apps/mobile` já espera a API em `http://localhost:3000` (ver `eas.json`, `app.config.ts`,
  e `apps/mobile/.env.example`) — exatamente a porta da API de origem.
- CI em `.github/workflows/ci.yml`: jobs `secret-scanning` (gitleaks) e `mobile`
  (lint · typecheck · tests, `working-directory: apps/mobile`, `npm ci --legacy-peer-deps`).
- Documentação de arquitetura em `.agents/` (hoje 100% específica do mobile).

---

## 2. Decisões consolidadas (respostas do usuário)

| Tema | Decisão |
|------|---------|
| **ts-rest** | Mover como está (Fastify + ZodTypeProvider). Refatorar para ts-rest = **etapa futura** documentada. |
| **packages/ compartilhado** | Criar **workspaces npm no root** + `packages/contracts` (semente). |
| **Auth no mobile** | Só trazer a API; **não tocar** no client/auth do mobile nesta etapa. |
| **Testes** | Manter integração (auth/users) + smoke local (exigem Docker Postgres/Redis). CI só smoke/unit. |
| **Original** | **Copiar**; manter o repositório de origem intacto (sem deletar, sem tocar no git dele). |
| **Documentação** | Mover `.agents` atuais → `.agents/mobile/` (**git mv**); criar `.agents/api/`; comum fica em `.agents/`; **sem nova ADR**. |

---

## 3. Reconhecimento técnico da API de origem

### Stack
- Node 22 LTS, TypeScript 5 strict, `type: module`.
- Fastify 5 + `@fastify/type-provider-zod` (Zod nos schemas, **não** ts-rest).
- Prisma 6 + PostgreSQL 16, Redis 7 (ioredis), Argon2 (senhas).
- Vitest + `@fastify/inject` (testes de integração precisam de DB/Redis reais).
- Swagger via `@fastify/swagger` + `@fastify/swagger-ui`.

### Estrutura `src/`
```
src/
├── app/
│   ├── build-app.ts     # composition root
│   └── server.ts        # entry
├── config/
│   ├── env.ts           # Zod-validated env (loadEnv/getEnv)
│   └── logger.ts        # Pino + redact paths
├── plugins/
│   ├── cookie.ts  cors.ts  error-handler.ts  helmet.ts  jwt.ts
│   ├── prisma.ts  rate-limit.ts  redis.ts  swagger.ts
├── modules/
│   ├── auth/  → controller, guard, route, schema, service, session.repository
│   └── users/ → controller, repository, route, schema, service
└── shared/
    ├── errors/app-error.ts   # hierarquia AppError
    ├── http/codes.ts
    └── utils/version.ts
```

### Modelo de autenticação
| Token | Storage | TTL | Propósito |
|-------|---------|-----|-----------|
| Access (JWT) | `Authorization: Bearer` | 15 min | auth stateless |
| Refresh (UUID opaco) | `refresh_token` httpOnly cookie | 7 dias | rotação de sessão |

- Rotação a cada refresh; revoga o token antigo; detecção de reuso revoga a família.
- Logout limpa cookie e revoga sessão.
- Rate limiting (Redis em prod), CORS allowlist, Helmet, `AppError → HTTP` tipado.

### Prisma (`schema.prisma`)
- `User` (id uuid, email único, name, password, active, timestamps) → `users`
- `Session` (userId, refreshToken, refreshFamily, expiresAt, revokedAt) → `sessions`
  (índices em userId, refreshToken, refreshFamily; cascade delete).

### Endpoints (sob prefixo `/api/v1`)
- Auth: `POST /api/v1/auth/login`, `GET /api/v1/auth/me`, `POST /api/v1/auth/refresh`,
  `POST /api/v1/auth/logout`.
- Users: `POST /api/v1/users/register`, `PUT /api/v1/users/change-password`.
- System: `GET /health`, `GET /ready`, `GET /` (info+version), `GET /docs` (Swagger).

### Infra
- `docker-compose.yml`: postgres:16-alpine (porta 5433) + redis:7-alpine (porta 6380, com
  password). Usado para dev/test.
- `Dockerfile`: multi-stage (builder ts → runner node:22-alpine + tini), prisma generate.
- Env vars (`.env.example`): `NODE_ENV`, `PORT` (3000), `HOST`, `DATABASE_URL`, `REDIS_URL`,
  `JWT_ACCESS_SECRET` (min 32), `JWT_REFRESH_SECRET` (min 32), `JWT_ACCESS_TTL` (15m),
  `JWT_REFRESH_TTL_DAYS` (7), `CORS_ORIGIN`, `SESSION_CLEANUP_CRON`, `LOG_LEVEL`.
- Testes: `tests/auth.test.ts`, `users.test.ts`, `infra.test.ts`, `security-baseline.test.ts`,
  `smoke.test.ts`, `env.test.ts`, `errors.test.ts`. `vitest.config.ts` embute envs de teste
  (`PORT=3001`, DB `base_test`, Redis `:6380`).

---

## 4. Etapas de execução

### Etapa 1 — Root de monorepo (workspaces npm)
**Por quê:** escolhido "criar packages/ compartilhado" → introduzir workspaces npm no root.

Criar no root:
- `package.json` — `private: true`, `workspaces: ["apps/*", "packages/*"]`, engine node ≥22,
  scripts agregados delegando aos workspaces (`dev`, `build`, `lint`, `test`, `typecheck`,
  `format`, `validate`).
- `.gitignore` raiz — `node_modules/`, `dist/`, `.env`, `.env.local`, `*.tsbuildinfo`,
  `coverage/`.
- `package-lock.json` raiz — gerado via `npm install`.

**Risco/validações obrigatórias:**
- O hoisting de workspaces pode quebrar o build/bundle do Expo/Metro em `apps/mobile`.
- Se quebrar: ajustar `apps/mobile/metro.config.js` (`watchFolders`, `nodeModulesPaths`).
- Ajustar `.github/workflows/ci.yml`: job `mobile` passa a instalar no root (workspaces) ou
  adequa `cache-dependency-path`.
- Garantir `npm run validate` em `apps/mobile` continua verde após a mudança.

### Etapa 2 — `apps/api` (copiar a API de origem)
**Copiar** a árvore funcional; refatorar apenas identidade e encaixe de convenções.

**Ajustes de identidade:** corpo da API → `@base/api` em `package.json`, rota `/` (info),
swagger title, mensagens de log.

**Ajustes de encaixe na arquitetura (AGENTS.md/ADR):**
- Adicionar `index.ts` barrels nas pastas que exportam (`app/`, `plugins/`, `modules/*/`,
  `shared/*`).
- Manter a separação de camadas: route → controller → service → repository (+ Prisma/Redis).

**Arquivos a criar em `apps/api/`:**
```
apps/api/
├── package.json
├── tsconfig.json
├── tsconfig.build.json
├── eslint.config.js
├── .prettierrc
├── .env.example
├── .env.test
├── vitest.config.ts
├── Dockerfile
├── docker-compose.yml
├── README.md
├── AGENTS.md
├── prisma/
│   ├── schema.prisma
│   └── migrations/
└── src/
    ├── app/        (build-app.ts, server.ts, index.ts)
    ├── config/     (env.ts, logger.ts, index.ts)
    ├── plugins/    (9 plugins + index.ts)
    ├── modules/
    │   ├── auth/   (controller, guard, route, schema, service, session.repository, index.ts)
    │   └── users/  (controller, repository, route, schema, service, index.ts)
    └── shared/
        ├── errors/ (app-error.ts, index.ts)
        ├── http/   (codes.ts, index.ts)
        └── utils/  (version.ts, index.ts)
```

**Scripts de `package.json` do api:** `dev` (tsx watch), `build` (tsc), `start`, `test`
(vitest), `lint`, `type-check`, `prisma:generate|migrate|deploy|studio`, `docker:up|down`,
`validate` (= lint → type-check → tests).

**Validação:** `cd apps/api && npm install && docker compose up -d && npm run validate`.

### Etapa 3 — `packages/contracts` (semente)
- Criar `packages/contracts/` com `package.json` (`@base/contracts`, private), `tsconfig.json`
  e um README curto.
- **Sem código de contrato real nesta etapa** (ts-rest virá na refatoração futura).
- Registrar no `decisions.md` (ADR-0014) que a localização final dos contratos é
  `packages/contracts` — resolve a pergunta em aberto do ADR-0014.

### Etapa 4 — Testes e validação
- `npm run validate` em `apps/api` (com `docker compose up` ativo).
- `npm run validate` em `apps/mobile` (confirmar que os workspaces não quebraram o app).
- Rodar `npm run lint` + `typecheck` no root (scripts agregados) para garantir.

### Etapa 5 — CI (`.github/workflows/ci.yml`)
- Adicionar job `api`: lint · typecheck · smoke/unit (**sem** integração nesta etapa, exige
  Docker). Ex.: `working-directory: apps/api`.
- Atualizar job `mobile` para a nova estrutura de workspaces.
- Manter `secret-scanning` (gitleaks).

### Etapa 6 — Documentação (reorganizada por escopo)
**Princípio:** separar em comum vs por-app.

**Comum → `.agents/`:**
- Reescrito `.agents/AGENTS.md` (index por agrupamento comum/mobile/api).
- `decisions.md` — atualizar ADR-0014 (contratos em `packages/contracts`).
- `adrs/` — sem mudança de local.
- **Novo** `monorepo.md` — workspaces, `apps/*` + `packages/*`, root scripts, CI multi-job.
- **Novo** `secrets.md` comum — princípios globais de segredos + apontar para cada app.

**Mover (git mv) → `.agents/mobile/`** (conteúdo atual é 100% mobile):
- `architecture.md`, `stack.md`, `code-standards.md`, `flows.md`, `limits.md`,
  `maintenance.md`, `secrets.md` (versão mobile).

**Novo → `.agents/api/`** (específico da API):
- `architecture.md` — layout `apps/api/src` (app/config/plugins/modules/shared), camadas,
  direção de dependência, Env Zod, módulos auth/users.
- `stack.md` — Fastify 5, Zod 4, Prisma, Redis, Argon2, Vitest, scripts,
  `docker compose`, E2E.
- `code-standards.md` — convenções da API (barrels, named exports, módulos, esquemas Zod,
  controller/service/repository).
- `flows.md` — login/refresh/reuse-detection/logout (Mermaid), modelos de token.
- `limits.md` — antipadrões da API (segredos no bundle, `secret`/`password` em logs,
  cache de dados no client, etc.).
- `secrets.md` — env vars da API, `JWT_*_SECRET` fora do código, `.env`/`.env.test` não
  commitados, `.env.example` como template.
- `maintenance.md` — checklist de sync.

**AGENTS.md por app:**
- Root `AGENTS.md` — atualizar "Architecture guides" para listar `.agents/` (comum),
  `.agents/mobile/`, `.agents/api/`; corrigir referências.
- `apps/mobile/AGENTS.md` — atualizar referências `../../.agents/…` → `../../.agents/mobile/…`.
- `apps/api/AGENTS.md` — novo entry point do app API, apontando para `.agents/api/` e root.

**Passada de ajuste de links relativos** em todos os `.md` movidos/reescritos (links internos
dependem do novo caminho).

### Etapa 7 — Limpeza
- Garantir que `.env`, `.env.test`, `node_modules`, `dist` não sejam commitados.
- Não copiar o `.git/` do repositório de origem (copiar apenas arquivos).
- Deixar o projeto original intacto; **não criar commits a menos que solicitado**.

---

## 5. Riscos e mitigação

1. **Workspaces quebram Expo/Metro do mobile** (principal risco).
   → Validar com `npm run validate` (mobile) + ajustar `metro.config.js` antes de concluir.
2. **Testes de integração exigem Docker** (Postgres/Redis).
   → CI roda apenas smoke/unit; documentar `docker compose up` para dev; manter
   `docker-compose.yml` no `apps/api`.
3. **Conflicto de portas / infra** (postgres 5433, redis 6380 local) — não conflitam com o repo
   atual; manter as portas de origem.
4. **Quebra de links nos `.md` movidos para `.agents/mobile/` e referências no root/mobile**
   → passada dedicada de ajuste de caminhos relativos.
5. **`runtimeVersion`/OTA do mobile** — a migração de API não afeta builds mobile (sem mudança
   nativa no app).

---

## 6. Critérios de aceite (Definition of Done)

- [ ] `apps/api` criado com estrutura modular e barrels, nome `@base/api`.
- [ ] `npm run validate` verde em `apps/api` com Docker ativo (lint → typecheck → tests).
- [ ] `npm run validate` verde em `apps/mobile` (workspaces não quebraram o app).
- [ ] Root `package.json` com workspaces + `.gitignore` + lockfile.
- [ ] `packages/contracts` criado (semente) e registrado no ADR-0014/decisions.
- [ ] CI com job `api` (smoke/unit) e job `mobile` ajustado.
- [ ] Documentação reorganizada: `.agents/` (comum), `.agents/mobile/`, `.agents/api/`.
- [ ] `AGENTS.md` (root/mobile) referências atualizadas; `apps/api/AGENTS.md` criado.
- [ ] Nenhum secret/env real commitado; **não criar commits a menos que solicitado**.
