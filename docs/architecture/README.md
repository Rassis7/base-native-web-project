# Arquitetura da Plataforma Mobile

> Documento de apoio ao épico 19 (MOB-154). Visão geral da arquitetura: stack, organização
> modular, Screens, execução, ambientes, principais decisões e links para as ADRs.
> A fonte canônica da arquitetura é a **ADR-0001**; a orientação prática por tópico está
> nos documentos desta pasta.

## Stack

- **React Native + Expo** (SDK 57) · **Expo Router** (navegação) · **TypeScript** (strict)
- **NativeWind** (Tailwind) · **Design System** próprio (`@/shared/design-system`)
- **TanStack Query** (estado de servidor) · **Jotai** (estado global) · `useState`/`useReducer` (local)
- **React Hook Form + Zod** (formulários) · **Expo SecureStore** (armazenamento seguro)
- **Sentry** (observabilidade) · **PostHog** (analytics/flags, reservado)
- **EAS Build / EAS Update** (build e distribuição)

> Detalhes completos em [dependencies.md](./dependencies.md).

## Arquitetura modular

A aplicação é organizada por **módulos de domínio/feature** (`src/modules/<dominio>`),
não por diretórios técnicos globais. Recursos transversais vivem em `src/shared`.

```text
Screen → Hooks/Controllers → Services/Use Cases → shared/api → Backend
```

Direção de dependência: `modules → shared`. **`shared` nunca importa de módulos.**

Módulos existentes: `auth`, `home`, `history`, `settings`. Infraestrutura em `shared`:
`api`, `config`, `design-system`, `observability`, `session`, `query`, `state`,
`navigation`, `components`, `hooks`.

> Guia detalhado: [mobile-playbook.md](./mobile-playbook.md).

## Organização de Screens

- Screens ficam em `modules/<dominio>/screens/<NomeScreen>/` (`<NomeScreen>.tsx` + `index.ts`).
- Screens são **finas**: renderizam UI e delegam comportamento a hooks; **sem regra de
  negócio** e **sem acesso direto à API**.
- Rotas (`src/app/**`) são arquivos finos que apenas montam a Screen.
- Componentes exclusivos da tela → `screens/<NomeScreen>/components/`; compartilhados do
  módulo → `modules/<dominio>/components/`; transversais → `shared`.
- Convenções de naming: ver [quality-dx.md](./quality-dx.md).

## Ambientes

Três ambientes isolados (ADR-0005, épicos 7/8):

| Ambiente | Uso | EAS profile | Channel | Identificador |
|---|---|---|---|---|
| Development | Dev local | `development` | — | `…base.dev` |
| Preview | QA/validação | `preview` | `preview` | `…base.preview` |
| Production | Público | `production` | `production` | `…base` |

- `EXPO_PUBLIC_ENV` resolve o ambiente; API/identificadores por ambiente em `app.config.ts`.
- Mudanças de JS/assets vão via **OTA**; mudanças nativas exigem novo build.
- Preview e produção são isolados (API, banco, analytics, Sentry).

## Execução

```bash
cd apps/mobile
npm install
npx expo start        # dev server (Expo Go / dev client)
```

- iOS: `npm run ios` · Android: `npm run android` · Web: `npm run web`
- Validação local: `npm run validate` (lint + typecheck + testes)
- Build/distribuição: EAS (`eas build --profile <dev|preview|production>`)

> Fluxo operacional completo: [apps/mobile/docs/build-release.md](../../apps/mobile/docs/build-release.md).

## Principais decisões

1. **Plataforma reutilizável**, não app isolado (ADR-0001).
2. **Arquitetura modular** por domínio, sem diretórios técnicos globais (ADR-0009).
3. **Estado de servidor ≠ estado global**: TanStack Query para servidor, Jotai para
   client-side, `useState`/`useReducer` para local.
4. **Autenticação por sessão**: access em memória + refresh no SecureStore + rotação
   (ADR-0003).
5. **Segredos nunca no app** — apenas variáveis públicas `EXPO_PUBLIC_*` (ADR-0012).
6. **Ambientes isolados** com EAS e canais de OTA (ADR-0005).
7. **Observabilidade desde o início** (Sentry), com sanitização de dados sensíveis (ADR-0007).
8. **Design System próprio** com variantes semânticas (ADR-0004).
9. **Listas virtualizadas** (`FlashList`) para grandes datasets/chats (ADR-0011).
10. **IA assistida por Skill** (`web-to-react-native`) com guardrails (ADR-0008).

## Índice de documentos

| Documento | Conteúdo |
|---|---|
| [mobile-playbook.md](./mobile-playbook.md) | Organização modular, camadas, convenções, forms, queries, mutations, navegação, listas, erros, loading, auth |
| [dependencies.md](./dependencies.md) | Stack e dependências |
| [navigation.md](./navigation.md) | Safe area, teclado, navegação, deep links, gestures |
| [lists-performance.md](./lists-performance.md) | Contêineres de lista e performance |
| [secrets.md](./secrets.md) | Política de segredos e logging seguro |
| [quality-dx.md](./quality-dx.md) | Qualidade, CI e developer experience |

## ADRs

- **[ADR-0001](../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md)** — Arquitetura base (fonte de verdade)
- Índice completo e convenção de nomeação: [docs/adrs/README.md](../adrs/README.md)

## AI Skills

- [docs/ai-skills/README.md](../ai-skills/README.md) — Skill `web-to-react-native` e regras para agentes.
