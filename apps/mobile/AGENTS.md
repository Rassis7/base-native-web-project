# Mobile App — Agent Instructions

## Expo v57

Read the exact versioned docs at https://docs.expo.dev/versions/v57.0.0/ before writing any code.

## Arquitetura modular

Organize o código em `src/modules/<dominio>` (unidade primária) e `src/shared` (recursos transversais).

Fluxo padrão dentro de cada módulo:

```text
Screen → Hooks/Controllers → Services/Use Cases → shared/api → Backend
```

Direção de dependência: `modules → shared`. `shared` nunca importa de módulos.

## Regras

- Use named exports apenas (nunca `export default`). Exporte via `index.ts` por pasta.
- Um componente por arquivo.
- Screens ficam em `modules/<dominio>/screens/<NomeScreen>/` e devem ser finas: sem regra de negócio e sem acesso direto à API.
- Screens consomem hooks do módulo; hooks consomem services; services consomem `@/shared/api`.
- Hooks de feature em `modules/<dominio>/hooks/`, services em `modules/<dominio>/services/`, tipos em `modules/<dominio>/types/`.
- Componentes exclusivos de uma tela ficam em `screens/<NomeScreen>/components/`; componentes compartilhados dentro do módulo sobem para `modules/<dominio>/components/`.
- Não criar pastas vazias. Crie subpastas de `shared` (design-system, components, hooks, services, schemas, state, types, utils) apenas quando houver conteúdo real.
- Infraestrutura transversal (API client, config) fica em `shared/`. Não duplique primitives.
- HTTP via `@/shared/api` (`apiClient`). Componentes visuais e Screens não chamam `fetch` diretamente.
- Estado local: `useState`/`useReducer`. Estado de servidor (épico 05): TanStack Query. Estado global (épico 05): Jotai.
- Base URL da API via `EXPO_PUBLIC_API_URL` (fallback em `src/shared/config/env.ts`).
