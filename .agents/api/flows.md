# Fluxos-Chave da API (`apps/api`) — Contexto para IA

> Diagramas Mermaid dos fluxos centrais. Fonte: `src/modules/auth`, `src/modules/users`
> (código) e ADR-0003/ADR-0014. Modelo de tokens no fim.

## Modelo de tokens

- **Access token**: JWT curto (default 15m) no header `Authorization: Bearer`, verificado pelo
  `authGuard`.
- **Refresh token**: UUID opaco em cookie httpOnly (`refresh_token`, `sameSite: lax`, path
  `/api/auth`, `secure` em produção), duração default 7 dias.
- **Rotação**: a cada refresh, o refresh token antigo é revogado e um novo é emitido (mesma
  família).
- **Detecção de reuse**: se um refresh token já revogado é usado novamente, **toda a família** é
  revogada.

## 1. Login

```mermaid
sequenceDiagram
    participant C as Cliente (mobile)
    participant R as POST /api/auth/login
    participant SV as AuthService
    participant REP as SessionRepository
    participant DB as Postgres

    C->>R: email + password
    R->>SV: login(credenciais)
    SV->>REP: findUserWithPassword(email)
    REP-->>SV: user (password hash)
    SV->>SV: argon2.verify(password)
    SV->>REP: createSession(userId, refreshFamily)
    REP-->>SV: refreshToken (uuid)
    SV-->>R: { accessToken, user }
    R-->>C: 200 + cookie refresh_token + accessToken
```

## 2. Refresh com detecção de reuse

```mermaid
sequenceDiagram
    participant C as Cliente
    participant R as POST /api/auth/refresh-token
    participant SV as AuthService
    participant REP as SessionRepository
    participant DB as Postgres

    C->>R: cookie refresh_token
    R->>SV: refreshAccessToken(refreshToken)
    SV->>REP: findSessionByRefreshToken(token)
    REP-->>SV: session + user
    alt token já revogado (reuse)
        SV->>REP: revokeFamily(refreshFamily)
        SV-->>R: UnauthorizedError
        R-->>C: 401
    else token válido
        SV->>REP: revokeSession(token) + createSession(nova)
        SV-->>R: { accessToken, novo refreshToken }
        R-->>C: 200 + novo cookie
    end
```

## 3. Logout

```mermaid
sequenceDiagram
    participant C as Cliente
    participant R as POST /api/auth/logout
    participant SV as AuthService
    participant REP as SessionRepository

    C->>R: cookie refresh_token
    R->>SV: revokeTokens(refreshToken)
    SV->>REP: revokeSession(refreshToken)
    R-->>C: 204 (cookie limpo)
```

## 4. Usuários

```mermaid
flowchart LR
    A[POST /api/users/register] --> V{email já existe?}
    V -- Sim --> E[ConflictError EMAIL_IN_USE]
    V -- Não --> H[argon2.hash + createUser]
    H --> OK[201 userResponse]

    B[PUT /api/users/change-password<br/>authGuard] --> P[argon2.verify atual<br/>+ hash nova]
    P --> U[updateUserPassword]
    U --> NO[204]
```

## Convenções

- `GET /api/auth/me` usa `authGuard` e retorna `userResponse`.
- Guardas vivem em `preHandler` nas rotas (`authGuard`), não nos handlers.
- Rotas de sessão são prefixadas `/api/auth`; cookies apontam para esse path.
