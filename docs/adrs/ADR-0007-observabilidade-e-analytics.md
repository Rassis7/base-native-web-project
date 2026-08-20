# ADR-0007 — Observabilidade e analytics

- **Status:** Aceita
- **Data:** 2026-08-17
- **Atualizada:** 2026-08-20 (Épico 9)
- **Relacionada:** [ADR-0001 — Arquitetura Base da Plataforma Mobile](ADR-0001-arquitetura-base-plataforma-mobile.md)
- **Backlog:** [Épicos 9 e 10 — Observabilidade, Analytics e Feature Flags](../backlog/mobile/09-observabilidade.md), [Analytics e Feature Flags](../backlog/mobile/10-analytics-feature-flags.md)

## Contexto

A plataforma precisa diagnosticar erros JavaScript e nativos, performance e falhas de API, além de registrar eventos de produto e controlar feature flags por ambiente sem expor dados sensíveis.

## Decisão

Utilizar Sentry para erros, crashes, releases, performance e breadcrumbs. Utilizar PostHog como provider preferencial de analytics e feature flags (a ser integrado no Épico 10).

Os módulos acessam abstrações compartilhadas de observabilidade/analytics, e não SDKs diretamente. Development, Preview e Production são isolados. Tokens, credenciais, payloads privados e headers sensíveis são sanitizados antes do envio.

### Sentry (implementado no Épico 9)

- SDK `@sentry/react-native`; fonte central em `src/shared/observability`.
- **Ambientes**: `environment` = `config.env` (`development | preview | production`).
- **Releases**: `release = "<name>@<version>+<buildNumber>"`; source maps habilitados via Metro `getSentryExpoConfig`, token `SENTRY_AUTH_TOKEN` como secret EAS (ou `.env.local` gitignored).
- **Performance**: `tracesSampleRate` por ambiente — `production` 0.1, `preview` 0.2, `development` 1.0.
- **Breadcrumbs**: navegação (route) e eventos, com dados sanitizados.
- **API (MOB-064)**: `ApiClient` reporta falhas via `observabilityReporter` (endpoint seguro, status, duração, contexto sanitizado, sem header de auth); TanStack Query integrado — erros de query capturados com `queryKey`.
- **Sanitização (MOB-065)**: `sanitize`/`sanitizeHeaders`/`sanitizeUrl` em `beforeSend`, `beforeBreadcrumb` e na instrumentação — redação de tokens/credenciais/headers sensíveis/payloads privados.
- **App wiring**: `initSentry()` no boot do `_layout.tsx`; `wrapApp` disponível para envolver a raiz.

## Alternativas consideradas

- chamadas diretas aos SDKs em cada módulo;
- utilizar uma única ferramenta para todas as responsabilidades;
- registrar dados sem distinção de ambiente.

## Consequências

A abstração facilita troca de provider e padroniza segurança, mas exige contratos de eventos, política de amostragem, governança de propriedades e manutenção de integrações externas.

## Questões resolvidas

- taxonomia de eventos de erros: errors JS/nativos, falhas de API e erros de query, com breadcrumbs de navegação;
- amostragem por ambiente: production 0.1 / preview 0.2 / development 1.0;
- dados permitidos: apenas valores públicos e sanitizados; secrets nunca embarcados ou enviados;
- integração segura com TanStack Query: captura de `query.state.error` com `queryKey`, sem payloads privados.

## Pendências

- integrar PostHog (analytics + feature flags) no Épico 10, seguindo a mesma abstração de `shared/observability`.
