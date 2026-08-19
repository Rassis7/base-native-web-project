<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 5 — Gerenciamento de estado -->

> ADRs relacionadas: ADR-0001. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 5 — Gerenciamento de estado

## MOB-032 — Configurar TanStack Query

- [x] Criar `QueryClient`.
- [x] Configurar provider.
- [x] Definir defaults de retry.
- [x] Definir stale time inicial.
- [x] Definir estratégia de tratamento de erros.

## MOB-033 — Criar padrão para Queries

- [x] Organizar queries por módulo/feature.
- [x] Definir query keys.
- [x] Definir tipagem.
- [x] Definir estratégia de cache.
- [x] Evitar diretório global monolítico de queries.

## MOB-034 — Criar padrão para Mutations

- [x] Organizar mutations por módulo.
- [x] Definir invalidação.
- [x] Definir optimistic updates.
- [x] Definir rollback.
- [x] Definir tratamento de erros.

## MOB-035 — Configurar Jotai

- [x] Instalar e configurar Jotai.
- [x] Organizar atoms por módulo/domínio.
- [x] Utilizar `shared/state` somente para estado verdadeiramente transversal.
- [x] Criar exemplo de atom.
- [x] Documentar quando Jotai não deve ser utilizado.

## MOB-036 — Documentar estratégia de estado

Formalizar:

```text
Backend/cache → TanStack Query
Estado global client-side → Jotai
Persistência de sessão → camada de infra por plataforma
Estado local → useState/useReducer
```

- [x] Documentar exemplos.
- [x] Documentar anti-patterns.
- [x] Relacionar estado à organização modular.

---

## Convenções estabelecidas

### Dependências

- `@tanstack/react-query` (^5), `jotai` (^2) e `expo-secure-store` (~57) instalados em `apps/mobile`.
- Providers globais montados em `shared/providers/AppProviders.tsx`, injetados no topo de `src/app/_layout.tsx`.
- `shared/query/queryClient.ts` cria o `QueryClient` único com defaults: `queries.retry = 1`, `queries.staleTime = 30_000`, `queries.gcTime = 5 * 60_000`, `queries.refetchOnWindowFocus = false`, `mutations.retry = 0`.

### Estratégia de estado

| Tipo de estado | Ferramenta | Onde vive |
| --- | --- | --- |
| Backend/cache | TanStack Query | `modules/<dominio>/hooks/` |
| Global client-side | Jotai | `shared/state/` (somente transversal) |
| Persistência de sessão | camada de infra | `shared/session/` |
| Local | `useState`/`useReducer` | no próprio componente/hook |

### Sessão multiplataforma (`shared/session` + `shared/state`)

- `shared/session/types.ts` define `Session { accessToken, refreshToken }` (movido de `modules/auth/types` por ser transversal: usado por `shared/api`).
- `shared/session/sessionStorage.ts` abstrai a persistência por plataforma:
  - **Mobile nativo**: `expo-secure-store` (key `auth.session`).
  - **Web**: sem persistência de token no client; a sessão depende de **cookie `HttpOnly`** emitido pelo backend. `load()` retorna `null` e `save()` é no-op no web.
- `shared/state/sessionAtom.ts` define os atoms: `sessionAtom`, `isAuthenticatedAtom`, `sessionHydratedAtom`.
- `shared/state/useSession.ts` expõe `{ session, hydrate, signIn, signOut }`, orquestrando atom (memória) + storage (persistência).
- Regra de fronteira: **`modules/*` nunca tocam storage diretamente**. Consomem `useSession()` ou escrevem no atom via hooks.

### Autenticação no `shared/api`

- `shared/api/tokenProvider.ts` implementa `TokenProvider` lendo o `sessionAtom` via `getDefaultStore()`:
  - **Web**: `getAccessToken()` retorna `null` (auth via cookie `HttpOnly`).
  - **Nativo**: retorna `session.accessToken`.
- `shared/api/index.ts` cria o `apiClient` singleton passando `sessionTokenProvider`, habilitando header `Authorization` e refresh no nativo sem mudar o contrato dos módulos.
- `shared/api/client.ts` injeta `credentials: 'include'` no `fetch` **somente no web**, para que o navegador envie o cookie `HttpOnly` em chamadas cross-origin.
- Requisito do backend (web): responder com `Access-Control-Allow-Credentials: true` e `Access-Control-Allow-Origin` igual à origem exata do frontend (configurado via variáveis de ambiente), nunca `*`.
- `refreshAccessToken()` retorna `null` (refresh real é pendência; ver abaixo).

### Mutations por módulo (referência: auth)

- `modules/auth/hooks/useLogin.ts` usa `useMutation` com `mutationFn = AuthService.login` e `onSuccess` chamando `signIn(session)` do `useSession`.
- `modules/auth/hooks/useLoginForm.ts` consome `mutateAsync` + `isPending` e mantém o mapeamento de erro de API em `form.setError('root.server', ...)`.
- Convenções:
  - Mutations vivem em `modules/<dominio>/hooks/` (nunca em `shared` global).
  - `isPending` da mutation é a fonte de loading do submit.
  - Erros de API seguem para o formulário (RHF) quando há formulário; para actions sem formulário, o erro é tratado no próprio hook.
  - Em auth, `optimistic update` e `rollback` **não se aplicam** (não há cache local a otimizar). Só habilite quando houver lista/cache real para manter consistente.

### Queries e query keys por módulo

- **Não criar diretório global monolítico de queries** (nada de `shared/queries` ou `shared/mutations`).
- Query keys vivem no próprio módulo, ex.: `modules/<dominio>/queryKeys.ts`:

  ```ts
  export const authKeys = {
    all: ['auth'] as const,
    session: () => [...authKeys.all, 'session'] as const,
  };
  ```

- Hooks de leitura seguem `use<Feature>Query` / `use<Feature>Mutation`, retornando a query/mutation do TanStack sem re-implementar cache.
- Tipagem: `mutationFn`/`queryFn` tipadas a partir do retorno de `AuthService`/services do módulo.
- Cache: prefira `staleTime` por query quando o dado for estável; invalide via `queryClient.invalidateQueries({ queryKey })` após mutations que alteram o mesmo recurso.
- TanStack Query guarda estado remoto/cache; **Jotai não espelha resultado de query** (evitar duplicação de fonte da verdade).

### Anti-patterns

- ❌ Salvar token de auth em `AsyncStorage` ou `localStorage` no web.
- ❌ Usar Jotai para cache de backend (isso é responsabilidade do TanStack Query).
- ❌ Usar TanStack Query para estado global puramente client-side.
- ❌ Expor detalhes de storage/cookie dentro de `modules/*`.
- ❌ Criar `shared/queries` ou `shared/mutations` monolíticos.

### Pendências (next steps)

- **Refresh de token** (nativo): implementar `refreshAccessToken()` real em `sessionTokenProvider`, persistindo o novo par de tokens no secure store.
- **Restauração web**: adicionar endpoint `GET /auth/me` (ou equivalente) para reidratar a sessão via cookie `HttpOnly`; hoje o web mantém a sessão apenas em memória.
- **Rotas session-aware**: usar `sessionHydratedAtom` + `sessionAtom` para guardas de navegação (ex.: `Redirect` entre grupos `(auth)` e `(public)`), evitando flicker durante a hidratação. Requer a criação de um grupo de rotas protegidas.
