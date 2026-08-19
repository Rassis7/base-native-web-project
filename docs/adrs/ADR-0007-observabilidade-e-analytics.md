# ADR-0007 — Observabilidade e analytics

- **Status:** Proposta
- **Data:** 2026-08-17
- **Relacionada:** [ADR-0001 — Arquitetura Base da Plataforma Mobile](ADR-0001-arquitetura-base-plataforma-mobile.md)
- **Backlog:** [Épicos 9 e 10 — Observabilidade, Analytics e Feature Flags](../backlog/mobile/09-observabilidade.md), [Analytics e Feature Flags](../backlog/mobile/10-analytics-feature-flags.md)

## Contexto

A plataforma precisa diagnosticar erros JavaScript e nativos, performance e falhas de API, além de registrar eventos de produto e controlar feature flags por ambiente sem expor dados sensíveis.

## Decisão proposta

Utilizar Sentry para erros, crashes, releases, performance e breadcrumbs. Utilizar PostHog como provider preferencial de analytics e feature flags.

Os módulos deverão acessar abstrações compartilhadas de analytics e feature flags, e não SDKs diretamente. Development, Preview e Production deverão ser isolados. Tokens, credenciais, payloads privados e headers sensíveis devem ser sanitizados antes do envio.

## Alternativas consideradas

- chamadas diretas aos SDKs em cada módulo;
- utilizar uma única ferramenta para todas as responsabilidades;
- registrar dados sem distinção de ambiente.

## Consequências

A abstração facilita troca de provider e padroniza segurança, mas exige contratos de eventos, política de amostragem, governança de propriedades e manutenção de integrações externas.

## Questões para aceitação

- definir taxonomia de eventos;
- definir retenção e dados permitidos;
- definir amostragem por ambiente;
- validar integração segura com TanStack Query.
