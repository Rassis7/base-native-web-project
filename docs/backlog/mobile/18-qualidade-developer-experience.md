<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 18 — Qualidade e Developer Experience -->

> ADRs relacionadas: ADR-0001. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 18 — Qualidade e Developer Experience

## MOB-142 — Configurar ESLint

- [ ] Configurar regras.
- [ ] Integrar TypeScript.
- [ ] Adicionar script.

## MOB-143 — Configurar Prettier

- [ ] Criar configuração.
- [ ] Integrar fluxo local.

## MOB-144 — Configurar validação de TypeScript

- [ ] Criar script.
- [ ] Integrar CI.

## MOB-145 — Criar pipeline de validação local

Comando único para executar:

```text
lint
typecheck
tests
```

## MOB-146 — Configurar CI inicial

Executar automaticamente:

- [ ] install;
- [ ] lint;
- [ ] typecheck;
- [ ] tests.

## MOB-147 — Criar convenções de imports

- [ ] Definir aliases.
- [ ] Definir imports entre módulos e shared.
- [ ] Evitar imports profundos inadequados.

## MOB-148 — Criar convenções de naming

- [ ] Screens.
- [ ] Components.
- [ ] Hooks.
- [ ] Services.
- [ ] Schemas.
- [ ] Atoms.

## MOB-149 — Criar convenções para organização por módulo/feature

- [ ] Definir quando criar módulo.
- [ ] Definir quando adicionar nova Screen ao módulo existente.
- [ ] Definir quando dividir um módulo.
- [ ] Definir quando promover código para `shared`.
- [ ] Documentar exemplos e anti-patterns.

---
