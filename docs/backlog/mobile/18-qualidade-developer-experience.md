<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 18 — Qualidade e Developer Experience -->

> ADRs relacionadas: ADR-0001. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 18 — Qualidade e Developer Experience

> **Status:** Concluído (2026-08-20).
> **Consolidado em:** [docs/architecture/quality-dx.md](../../architecture/quality-dx.md) e
> [ADR-0013 — Qualidade e Developer Experience](../../adrs/ADR-0013-qualidade-developer-experience.md).

## MOB-142 — Configurar ESLint

- [x] Configurar regras.
- [x] Integrar TypeScript.
- [x] Adicionar script.

## MOB-143 — Configurar Prettier

- [x] Criar configuração.
- [x] Integrar fluxo local.

## MOB-144 — Configurar validação de TypeScript

- [x] Criar script.
- [x] Integrar CI.

## MOB-145 — Criar pipeline de validação local

Comando único para executar:

```text
lint
typecheck
tests
```

- [x] `npm run validate`

## MOB-146 — Configurar CI inicial

Executar automaticamente:

- [x] install;
- [x] lint;
- [x] typecheck;
- [x] tests.

## MOB-147 — Criar convenções de imports

- [x] Definir aliases.
- [x] Definir imports entre módulos e shared.
- [x] Evitar imports profundos inadequados.

## MOB-148 — Criar convenções de naming

- [x] Screens.
- [x] Components.
- [x] Hooks.
- [x] Services.
- [x] Schemas.
- [x] Atoms.

## MOB-149 — Criar convenções para organização por módulo/feature

- [x] Definir quando criar módulo.
- [x] Definir quando adicionar nova Screen ao módulo existente.
- [x] Definir quando dividir um módulo.
- [x] Definir quando promover código para `shared`.
- [x] Documentar exemplos e anti-patterns.

---
