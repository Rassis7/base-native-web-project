<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 9 — Observabilidade -->

> ADRs relacionadas: ADR-0007. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 9 — Observabilidade

## MOB-059 — Integrar Sentry

- [ ] Instalar SDK.
- [ ] Configurar Expo.
- [ ] Validar captura de erro JS.
- [ ] Validar captura de crash nativo.

## MOB-060 — Configurar ambientes no Sentry

- [ ] Development.
- [ ] Preview.
- [ ] Production.

## MOB-061 — Configurar releases no Sentry

- [ ] versão;
- [ ] build;
- [ ] release;
- [ ] source maps quando aplicável.

## MOB-062 — Configurar monitoramento de performance

- [ ] Habilitar tracing.
- [ ] Definir amostragem adequada por ambiente.
- [ ] Validar transações relevantes.

## MOB-063 — Configurar breadcrumbs

- [ ] Navegação.
- [ ] Ações relevantes.
- [ ] Requests quando seguro.
- [ ] Evitar informações sensíveis.

## MOB-064 — Criar observabilidade para erros de API

- [ ] Capturar endpoint de forma segura.
- [ ] Capturar status.
- [ ] Capturar duração.
- [ ] Capturar contexto seguro.
- [ ] Integrar com TanStack Query quando aplicável.

## MOB-065 — Implementar sanitização de dados sensíveis

- [ ] Remover tokens.
- [ ] Remover credenciais.
- [ ] Remover headers sensíveis.
- [ ] Evitar payloads privados.
- [ ] Validar configuração antes de Production.

> Consolidar política na **ADR-0007 — Observabilidade e analytics**.

---
