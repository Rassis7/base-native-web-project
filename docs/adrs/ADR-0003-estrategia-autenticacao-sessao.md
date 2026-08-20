# ADR-0003 — Estratégia de autenticação e sessão

- **Status:** Aceita
- **Data:** 2026-08-17
- **Relacionada:** [ADR-0001 — Arquitetura Base da Plataforma Mobile](ADR-0001-arquitetura-base-plataforma-mobile.md)
- **Backlog:** [Épico 6 — Autenticação e sessão](../backlog/mobile/06-autenticacao-sessao.md)

## Contexto

O aplicativo precisa manter sessões seguras, renovar credenciais sem interromper o usuário e lidar com logout, revogação e múltiplas requisições simultâneas.

## Decisão proposta

Adotar access token de curta duração mantido em memória e refresh token persistido exclusivamente no Expo SecureStore. O refresh deve ser rotacionado pelo backend, com controle de concorrência no cliente e invalidação da sessão no logout.

O acesso à sessão deve ser encapsulado por um session manager e integrado ao API client. Screens e componentes não devem manipular tokens diretamente.

## Alternativas consideradas

- persistir access token no dispositivo;
- utilizar apenas refresh token sem controle de sessão;
- delegar toda a sessão a um SDK externo sem abstração própria.

## Consequências

A estratégia reduz a exposição de credenciais no dispositivo, mas exige coordenação entre backend, API client, bootstrap da aplicação e tratamento de refresh concorrente.

## Decisões de contrato

- `POST /auth/login` — recebe credenciais e retorna `{ accessToken, refreshToken }`.
- `POST /auth/refresh` — recebe `{ refreshToken }` e rotaciona ambos os tokens (`{ accessToken, refreshToken }`).
- `POST /auth/logout` — revoga a sessão no backend (204).
- Access token: curta duração, mantido exclusivamente em memória (Jotai default store).
- Refresh token: persistido exclusivamente no Expo SecureStore sob a chave `auth.refreshToken`.
- Refresh é acionado por `401` no API client e faz replay da requisição original; single-flight evita renovações simultâneas.
- Falha definitiva no refresh invalida a sessão local.
