# ADR — API backend e contratos tipo-safe com ts-rest

- **Status:** Proposta
- **Data:** 2026-08-21
- **Relacionada:** ADR-0001, ADR-0002, ADR-0003

## Contexto

A plataforma é um monorepo React Native (Expo SDK 57) hoje com apenas `apps/mobile`,
mas a estrutura já antecipa um backend. Vamos adicionar uma API em `apps/api` usando
**Fastify**, e precisamos de contratos consistentes entre o front (React Native) e o
back (Node), evitando "drift" de tipos (campo renomeado no back quebra o front, etc.).

Há um padrão conhecido (tRPC) focado em Next.js e procedure-first, mas a nossa
arquitetura mantém um `apiClient` central em `@/shared/api` como **único ponto de
entrada HTTP**, separação rígida de camadas (`Screen → Hooks → Services → apiClient`)
e já usa **Zod** para validação de formulários.

## Decisão proposta

Adotar **ts-rest** para definir contratos tipo-safe entre `apps/api` (Fastify) e
`apps/mobile`, com **Fastify** como framework HTTP do backend em `apps/api`.

- Os contratos são objetos TypeScript (com `zod` para paths, params, body e
  responses) compartilhados entre servidor e cliente — **sem codegen**, sem
  duplicação de schemas.
- O contrato é a **fonte da verdade**; o servidor Fastify e o cliente tipam contra ele.
- No backend, implementamos o contrato com `@ts-rest/fastify`.
- No front, os hooks/services/clientes tipados consomem o contrato respeitando o
  fluxo `Screen → Hooks → Services → apiClient` (o contrato pode alimentar o
  `apiClient` como transporte, sem substituí-lo).
- A integração com **TanStack Query** via `@ts-rest/react-query` permanece uma opção,
  mas decidimos preservar a camada `services` como fronteira.

> **Estado atual (2026-08-21):** a `apps/api` foi trazida como está (Fastify 5 +
> `@fastify/type-provider-zod`/Zod 4, Prisma, Redis, Auth com refresh rotation) — **sem
> ts-rest ainda**. Criou-se uma semente em `packages/contracts` (`@base/contracts`,
> zod only). A adoção do ts-rest é **incremental e futura**; esta ADR registra a direção
> e o racional, não um refactor imediato.

## Alternativas consideradas

- **tRPC** (procedure-first, Next.js-centric): integra bem com React Query, mas
  assume consumidores 100% TypeScript e "engessa" se surgir cliente não-TS ou API
  pública; mentalidade procedure, mais distante do `apiClient` REST atual.
- **oRPC** (contract-first, OpenAPI-first): bom para OpenAPI "de fábrica", mas setup
  com mais peças (builder + plugin OpenAPI) e tende a assumir o transporte, o que
  exige mais cuidado com a regra do `apiClient` único.
- **Hono RPC**: leve e roda em vários runtimes, mas integra TanStack Query
  manualmente e é menos "REST-shaped".

Escolhemos **ts-rest** por menor atrito de setup com Fastify, mentalidade REST que
casa com o `apiClient` atual e adoção incremental sem reescrever a camada de serviços.

## Consequências

- Contratos compartilhados exigem que o esquema de imports entre `apps/api`,
  `apps/mobile` e um possível `packages/` compartilhado seja definido (ver
  ADR-0002).
- Zod continua sendo a validação única (contrato e formulários usam os mesmos
  schemas).
- Mantém REST (legível em DevTools/curl/Postman) com type-safety end-to-end.
- O backend passa a usar Fastify; precisa de políticas de autenticação/erros
  alinhadas com ADR-0003 (sessão) e o `apiClient`.
- Decisão: os contratos compartilhados vivem em **`packages/contracts`** (workspace
  `@base/contracts`), consumível por `apps/api` e `apps/mobile`. A política de
  versionamento dos contratos permanece em aberto.

## Questões para aceitação

- Escalar a semente `packages/contracts` para cobrir auth/users antes de adotar ts-rest.
- Política de versionamento dos contratos.
- Autenticação no backend: como alinhar com o refresh/access token do ADR-0003.
