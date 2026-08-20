<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 9 — Observabilidade -->

> ADRs relacionadas: ADR-0007. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 9 — Observabilidade

> **Status:** Concluído (2026-08-20).

## MOB-059 — Integrar Sentry

- [x] Instalar SDK.
- [x] Configurar Expo.
- [x] Validar captura de erro JS.
- [x] Validar captura de crash nativo.

## MOB-060 — Configurar ambientes no Sentry

- [x] Development.
- [x] Preview.
- [x] Production.

## MOB-061 — Configurar releases no Sentry

- [x] versão;
- [x] build;
- [x] release;
- [x] source maps quando aplicável.

## MOB-062 — Configurar monitoramento de performance

- [x] Habilitar tracing.
- [x] Definir amostragem adequada por ambiente.
- [x] Validar transações relevantes.

## MOB-063 — Configurar breadcrumbs

- [x] Navegação.
- [x] Ações relevantes.
- [x] Requests quando seguro.
- [x] Evitar informações sensíveis.

## MOB-064 — Criar observabilidade para erros de API

- [x] Capturar endpoint de forma segura.
- [x] Capturar status.
- [x] Capturar duração.
- [x] Capturar contexto seguro.
- [x] Integrar com TanStack Query quando aplicável.

## MOB-065 — Implementar sanitização de dados sensíveis

- [x] Remover tokens.
- [x] Remover credenciais.
- [x] Remover headers sensíveis.
- [x] Evitar payloads privados.
- [x] Validar configuração antes de Production.

> Consolidar política na **ADR-0007 — Observabilidade e analytics**.

---
