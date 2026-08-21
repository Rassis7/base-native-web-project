# Monorepo — Contexto para IA

> Estrutura do monorepo, workspaces e integração contínua. Fonte: root `package.json`,
> `package-lock.json`, `.github/workflows/ci.yml`, ADR-0002/ADR-0014.

## Layout

```
base-native-web-project/
├── .agents/          # documentação de contexto (comum + mobile/ + api/)
├── .github/workflows/ci.yml
├── apps/
│   ├── mobile/       # app React Native/Expo (@base/mobile)
│   └── api/          # backend Fastify (@base/api) — trazido como base
├── packages/
│   └── contracts/    # semente de contratos compartilhados (@base/contracts)
├── package.json      # workspaces + scripts root
└── package-lock.json # lockfile canônico (root-only)
```

## Workspaces (npm)

O root `package.json` declara:

```json
"workspaces": ["apps/*", "packages/*"]
```

- **Lockfile canônico na raiz** (`package-lock.json`). Não existem `package-lock.json` dentro de
  `apps/*`/`packages/*`.
- `npm install`/`npm ci` rodam **na raiz**; dependências são hoisted para a raiz
  `node_modules`.
- Cada workspace tem `"name": "@base/…"` (ex.: `@base/mobile`, `@base/api`, `@base/contracts`) e
  `"engines": { "node": ">=22" }`.

## Scripts root

| Script | Equivalente por workspace |
|---|---|
| `dev:mobile` / `dev:api` | `npm start` / `npm run dev` |
| `build:api` | `npm run build` (@base/api) |
| `lint:mobile` / `lint:api` | `npm run lint` |
| `typecheck:mobile` / `typecheck:api` | `npm run typecheck` / `type-check` |
| `test:mobile` / `test:api` | `npm test` |
| `validate:mobile` / `validate:api` | `npm run validate` |

> Os scripts usam `--workspace=@base/...`. Ex.: `npm run validate:api`.

## CI (`.github/workflows/ci.yml`)

Três jobs:

1. **secret-scanning** — Gitleaks (todos).
2. **mobile** — `apps/mobile`: lint → typecheck → tests.
3. **api** — `apps/api`: `prisma generate` → lint → type-check → `test:ci` (smoke/unit, **sem**
   Docker).

Ambos os jobs instalam na raiz (`npm ci --legacy-peer-deps`, `working-directory: .`) usando o
`package-lock.json` da raiz como `cache-dependency-path`.

## Contratos compartilhados (`packages/contracts`)

Semente do contrato type-safe entre API e front (`@base/contracts`). Hoje exporta
`userResponseSchema` (Zod) + tipo `UserResponse`. É o embrião da adoção incremental de **ts-rest**
(ADR-0014): a API segue Fastify + zod por enquanto; o contrato será a fonte de verdade à medida
que for escalado para `auth`/`users`.

## Convenções

- Instalar/atualizar dependências sempre na raiz; nunca rodar `npm install` dentro de um
  workspace (gera lockfile local indesejado).
- Mudanças nativas no mobile exigem novo build (fingerprint) — nunca via OTA.
- Manter `apps/*` e `packages/*` com `"private": true` e identidade `@base/*`.

Veja também: [`secrets.md`](./secrets.md) (comum) e os pontos de entrada por app
([`mobile/AGENTS.md`](./mobile/AGENTS.md), [`api/AGENTS.md`](./api/AGENTS.md)).
