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

### Estado de servidor

- **Queries** (leitura): TanStack Query gerencia cache, refetch, invalidação e loading/error.
- **Mutations** (escrita): TanStack Query gerencia envio, `isPending`, erros e optimistic updates.
- **Infinite lists**: `useInfiniteQuery` + `onEndReached` (ver [Listas](#listas)).

### Estado global (Jotai)

- Jotai é reservado para estado **client-side realmente compartilhado** (ex.: sessão),
  organizado por domínio/feature em `shared/state` ou `modules/<dominio>/state`.
- Não use Jotai para cache de servidor — isso é papel do TanStack Query.
- Convenção de naming: `nomeAtom` (ex.: `sessionAtom.ts`).

### Estado local

- `useState` / `useReducer` para estado restrito ao componente ou pequena árvore local.
- Estado de formulário: delegado ao React Hook Form (ver [Formulários](#formularios)).

## Formulários

Use **React Hook Form + Zod** com os helpers do Design System.

- Schema Zod em `modules/<dominio>/schemas/<nome>Schema.ts` (ex.: `loginSchema`).
- Hook de formulário em `modules/<dominio>/hooks/` (ex.: `useLoginForm`).
- Consuma `Form` e `ControlledTextField` de `@/shared/components/form`.

```ts
// schemas/loginSchema.ts
import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
});
```

```ts
// hooks/useLoginForm.ts
import { useZodForm } from '@/shared/hooks';

export function useLoginForm() {
  const form = useZodForm(loginSchema, {
    defaultValues: { email: '', password: '' },
  });
  const onSubmit = form.handleSubmit(async (values) => {
    // values já está validado e tipado
  });
  return { form, onSubmit };
}
```

- Erros de servidor são registrados em `form.setError('root.server', {...})` e
  exibidos na Screen.
- Telas com formulário usam `KeyboardScreen`/`ScrollView` com
  `keyboardShouldPersistTaps="handled"` (ver [Navegação e experiência nativa](./navigation.md)).

## Queries

- Services expõem a chamada HTTP; hooks criam a **query** do TanStack Query.

```ts
// services/HistoryService.ts
import { apiClient } from '@/shared/api';

export const HistoryService = {
  list(signal?: AbortSignal) {
    return apiClient.get<HistoryItem[]>('/history', { signal });
  },
};
```

```ts
// hooks/useHistory.ts
import { useQuery } from '@tanstack/react-query';

export function useHistory() {
  return useQuery({
    queryKey: ['history'],
    queryFn: ({ signal }) => HistoryService.list(signal),
  });
}
```

- `queryKey` deve ser **estável e específico** (ex.: `['chat', conversationId]`).
- Padrões globais do `queryClient` (retry 1, `staleTime` 30s) já estão definidos em
  `@/shared/query`.
- Espelho visual para estados: use `EmptyState`, `LoadingState` e `ErrorState` do
  Design System (ver [Erros](#erros) e [Loading](#loading)).

## Mutations

- Semelhante às queries, mas com `useMutation`:
  - `mutateAsync` + `isPending` para submissão de formulários;
  - `onSuccess` para invalidar queries dependentes (`invalidateQueries`) e navegar;
  - tratamento de erro exibido na UI.

```ts
export function useLogin() {
  return useMutation({
    mutationFn: (credentials: LoginCredentials) => AuthService.login(credentials),
  });
}
```

- **Optimistic updates** podem ser usados para UX reativa, sempre revertendo em erro.
- Falha definitiva de autenticação invalida a sessão local (ver [Autenticação](#autenticacao)).

## Navegação

- Arquivos de rota em `src/app/**` são **finos**: apenas montam a Screen (`<XxxScreen />`).
- Navegação programática via helper `navigation` (`@/shared/navigation`):
  `push` / `replace` / `back` / `present` (modal).
- Grupos de rota: `(auth)` redireciona para `/` se autenticado; `(app)` protegido;
  `(public)` aberto.
- Params lidos com `useLocalSearchParams` do Expo Router.
- Safe area e teclado: ver [navigation.md](./navigation.md).

## Listas

- Pequenas/finitas (~≤10–20 itens): `ScrollView`/`ListScreen`.
- Longas/datasets: **virtualizar** com `DataList` (`@/shared/components/list`, wrapper `FlashList`).
- Paginação: `useInfiniteQuery` + `onEndReached`. Chats e grandes históricos usam `DataList`.
- `keyExtractor` com chave **estável** (id do domínio, nunca `index`); `renderItem` memoizado.
- Detalhes e anti-patterns em [lists-performance.md](./lists-performance.md).

## Erros

- **API**: o `apiClient` normaliza erros em `ApiError` (`status`, `code`, `message`,
  `payload`). Services repassam; hooks exibem.
- **TanStack Query**: `query.state.error` é capturado e reportado ao Sentry
  (com o `queryKey` sanitizado) via `@/shared/query`.
- **Tela**: use `ErrorState` do Design System para estados de falha de carregamento,
  e `form.setError('root.server', ...)` para erros de submissão de formulário.
- **Observabilidade**: tudo passa pelos sanitizadores de `@/shared/observability`
  (nunca logar tokens/senhas/payloads privados). Use `safeLog` no lugar de `console.log`
  para payloads do backend.

## Loading

- **Queries**: `isPending` no hook → `LoadingState` do Design System; `isFetching`
  para refetch em silêncio (sem trocar a tela inteira).
- **Mutations/formulários**: `isPending` desabilita o botão e mostra `loading`
  (ex.: `Button loading={isLoading} disabled={isLoading}`).
- **Listas**: `onEndReached` com footer de loading para paginação; estados vazios com
  `EmptyState`.

## Autenticação

A sessão é gerida em `@/shared/session` (consolidado na ADR-0003 e épico 06).

- **Access token**: curta duração, mantido **em memória** (Jotai), nunca persistido.
- **Refresh token**: persistido apenas no **Expo SecureStore**
  (`@/shared/session/secureStore`), nunca em AsyncStorage/env.
- Services usam o `apiClient`, que integra o header de auth e o **refresh automático**
  em `401` (com replay e single-flight), sem Screens/componentes manipular tokens.
- Fluxo de auth/layout: `(auth)` ↔ `(app)` via `navigation.replace`;
  logout chama `AuthService.logout` (revogação) e limpa a sessão local.

## Como criar um módulo e uma Screen

1. **Novo módulo** — quando existir um domínio coeso e reutilizável com fluxo
   `Screen → Hooks → Services → shared/api → Backend`.
   Crie `src/modules/<dominio>/` e apenas as subpastas usadas (`screens`, `hooks`,
   `services`, `schemas`, `types`, etc. — sem pastas vazias).
2. **Nova Screen** — crie `modules/<dominio>/screens/<NomeScreen>/` com
   `<NomeScreen>.tsx` + `index.ts`. A Screen é **fina**: consome hooks, sem regra de
   negócio e sem chamada direta à API.
3. **Componente exclusivo da tela** → `screens/<NomeScreen>/components/`.
4. **Componente usado por várias telas do mesmo módulo** → `modules/<dominio>/components/`
   (não vai para `shared`).
5. **Promover para `shared`** apenas com reutilização **concreta** (≥ 2 consumidores) ou
   infraestrutura transversal (api, design-system, observability, config, session,
   query, state). Nunca antecipar reuso futuro.
6. **Rota** — monte a Screen a partir de um arquivo fino em `src/app/...`.
