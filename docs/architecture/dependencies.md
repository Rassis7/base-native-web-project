# Stack e Dependências

> Documento de apoio ao épico 19 (MOB-151). Consolida a stack, as dependências do
> projeto e a direção de dependência da arquitetura modular. A organização de
> pastas e o fluxo por camadas vivem no [mobile-playbook.md](./mobile-playbook.md).

## Stack principal

A plataforma mobile é construída sobre (consolidado na ADR-0001):

| Camada | Tecnologia | Papel |
|---|---|---|
| Runtime | React Native (0.86) | Aplicação nativa multiplataforma |
| Framework | Expo (SDK 57) | Build, tooling e gerenciamento de projeto |
| Navegação | Expo Router | File-based routing nativo |
| Linguagem | TypeScript (strict) | Tipagem e segurança |
| Estilo | NativeWind (Tailwind) | Utilidades de estilo no modelo mental Tailwind |
| Estado de servidor | TanStack Query | Queries, mutations, cache, invalidação, infinite |
| Estado global | Jotai | Estado client-side compartilhado |
| Estado local | `useState` / `useReducer` | Estado restrito ao componente |
| Formulários | React Hook Form + Zod | Formulários e validação tipada |
| Armazenamento seguro | Expo SecureStore | Refresh token e dados sensíveis |
| Observabilidade | Sentry | Erros, crashes, performance, breadcrumbs |
| Analytics / flags | PostHog (reservado) | Analytics e feature flags (épico 10) |

## Dependências principais (`apps/mobile/package.json`)

### Runtime

- `expo`, `react-native`, `react`, `react-dom`
- `expo-router` (navegação), `expo-linking` (deep links)
- `expo-secure-store` (sessão segura), `expo-constants`, `expo-updates` (OTA)
- `expo-image`, `expo-font`, `expo-splash-screen`, `expo-status-bar`
- `nativewind`, `tailwind-merge`, `tailwind-variants`, `clsx`
- `@tanstack/react-query`, `jotai`, `@hookform/resolvers`, `react-hook-form`, `zod`
- `@sentry/react-native`
- `@shopify/flash-list` (listas virtualizadas)
- `react-native-safe-area-context`, `react-native-screens`
- `react-native-gesture-handler`, `react-native-reanimated`, `react-native-worklets`
- `@gorhom/bottom-sheet` (Sheet do Design System)
- `@expo/ui` (componentes nativos), `expo-symbols`, `expo-glass-effect`, `expo-device`,
  `expo-web-browser`, `expo-system-ui`, `@react-native-async-storage/async-storage`

### Desenvolvimento

- `eslint`, `eslint-config-expo`, `prettier`, `typescript`
- `vitest`, `@testing-library/react-native`
- `storybook`, `@storybook/react-native` e addons on-device
- `@tailwindcss/postcss`, `postcss`, `tailwindcss`

## Direção de dependência

```text
modules
   ↓
shared
```

Regras:

- `modules → shared` apenas.
- **`shared` nunca importa de módulos**.
- Módulos evitam acessar detalhes internos de outros módulos; usam o barrel
  (`index.ts`) do módulo quando necessário.
- Exceções de infraestrutura transversal residentes em `shared`: `api`, `config`,
  `design-system`, `observability`, `session`, `query`, `state`, `navigation`.

## Camadas e fluxo

Fluxo padrão (detalhado no [mobile-playbook.md](./mobile-playbook.md)):

```text
Screen → Hooks/Controllers → Services/Use Cases → shared/api → Backend
```

## Scripts disponíveis

| Script | Comando |
|---|---|
| Start | `npm start` (`npx expo start`) |
| iOS / Android / Web | `npm run ios` / `npm run android` / `npm run web` |
| Lint | `npm run lint` |
| Typecheck | `npm run typecheck` |
| Testes | `npm test` (`vitest run`) |
| Format | `npm run format` |
| Validação local | `npm run validate` (lint + typecheck + testes) |

> Detalhes de qualidade, CI e convenções em [quality-dx.md](./quality-dx.md).

## Referências

- [ADR-0001 — Arquitetura Base da Plataforma Mobile](../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md)
- [mobile-playbook.md](./mobile-playbook.md)
- [quality-dx.md](./quality-dx.md)
