# Mobile Playbook — Arquitetura modular

> Fonte: ADR-0001 e Épico 2 (MOB-005 a MOB-010). Guia de referência para organização do código mobile.

## Visão geral

A aplicação é organizada prioritariamente por **módulos de domínio/feature**, e não por diretórios técnicos globais.

```text
1 módulo = 1 domínio/feature coeso
1 módulo = 1..N telas relacionadas
```

```text
src/
  modules/
    auth/            # login, recuperação e redefinição de senha
    user/            # perfil, edição e preferências
    chat/            # conversas e detalhes
    settings/        # configurações
  shared/            # recursos transversais
```

## Fluxo arquitetural

O fluxo padrão dentro de cada módulo é:

```text
Screen
  ↓
Hooks / Controllers
  ↓
Services / Use Cases
  ↓
API Client / Infrastructure (shared/api)
  ↓
Backend
```

Direção de dependência:

```text
modules
   ↓
shared
```

`shared` nunca depende de módulos. Módulos evitam acessar detalhes internos de outros módulos.

## Estrutura de um módulo

```text
modules/
  auth/
    screens/
      LoginScreen/
        LoginScreen.tsx
        index.ts
        components/       # componentes exclusivos desta tela
    components/           # componentes compartilhados dentro do módulo
    hooks/                # hooks de feature
    services/             # services / use cases
    schemas/              # schemas de validação
    state/                # estado específico do módulo
    types/                # tipos do domínio
    utils/                # utilitários do domínio
```

Nem todas as pastas precisam existir. Crie-as conforme necessidade real. Um módulo simples pode começar apenas com `screens/<NomeScreen>/index.tsx`.

## Responsabilidades das camadas

| Camada | Responsabilidade | Proibido |
|---|---|---|
| **Screen** | Renderizar UI e delegar comportamento ao hook | Regra de negócio; chamada direta à API |
| **Hooks/Controllers** | Coordenar estado e comportamento da interface | Regras de domínio complexas; acesso direto ao fetch |
| **Services/Use Cases** | Encapsular chamadas, regras e integrações | Importar componentes React |
| **API Client** | Transporte HTTP, headers, erros, tokens, cancelamento | Conhecer domínios específicos |

## Convenções

- **Named exports** apenas. Nunca `export default`.
- Cada pasta com arquivos exportados deve ter um `index.ts` reexportando.
- **Um componente por arquivo.** Cada arquivo é responsável por um único componente.
- Componentes exclusivos de uma tela ficam em `screens/<NomeScreen>/components/`.
- Componentes usados por várias telas do mesmo módulo sobem para `modules/<dominio>/components/` (sem ir para `shared`).
- Hooks/utilitários compartilhados entre módulos vão para `shared/hooks`/`shared/utils` apenas com reutilização concreta.

## `shared`

`shared` é reservado para recursos verdadeiramente reutilizáveis entre módulos ou infraestrutura transversal.

Forma canônica:

```text
shared/
  design-system/
  components/
  hooks/
  services/
  api/
  schemas/
  state/
  types/
  utils/
  config/
```

Regras:

- O Design System pertence a `shared` (atende todos os módulos).
- Não mover código para `shared` só porque *pode* ser reutilizado no futuro.
- Preferir manter o código dentro do módulo até existir reutilização concreta.
- Criar as subpastas apenas quando houver conteúdo real (evitar pastas vazias).

## API Client

Localizado em `shared/api`, é a única porta de acesso HTTP da aplicação.

- Wrapper sobre `fetch` nativo, sem acoplamento ao provider HTTP.
- Normaliza erros em `ApiError` (`status`, `code`, `message`, `payload`).
- Suporta cancelamento via `AbortSignal`.
- Suporta token provider injetável (access token + renovação) — a integração completa de sessão ocorre no épico 06.
- Base URL configurada via `EXPO_PUBLIC_API_URL` (fallback em `shared/config/env.ts`).

Uso nos services:

```ts
import { apiClient } from '@/shared/api';

export const AuthService = {
  login(credentials: LoginCredentials, signal?: AbortSignal) {
    return apiClient.post<Session>('/auth/login', credentials, { signal });
  },
};
```

## Feature de referência

`modules/auth` demonstra o fluxo completo:

```text
LoginScreen
  ↓
useLogin (modules/auth/hooks)
  ↓
AuthService (modules/auth/services)
  ↓
apiClient (shared/api)
  ↓
Backend
```

## Estado

| Tipo de estado | Solução |
|---|---|
| Servidor / cache | TanStack Query (épico 05) |
| Global client-side | Jotai (épico 05) |
| Local | `useState` / `useReducer` |

Durante o épico 02, a feature de referência usa apenas `useState`.
