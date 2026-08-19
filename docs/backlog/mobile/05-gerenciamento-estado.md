<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 5 — Gerenciamento de estado -->

> ADRs relacionadas: ADR-0001. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 5 — Gerenciamento de estado

## MOB-032 — Configurar TanStack Query

- [ ] Criar `QueryClient`.
- [ ] Configurar provider.
- [ ] Definir defaults de retry.
- [ ] Definir stale time inicial.
- [ ] Definir estratégia de tratamento de erros.

## MOB-033 — Criar padrão para Queries

- [ ] Organizar queries por módulo/feature.
- [ ] Definir query keys.
- [ ] Definir tipagem.
- [ ] Definir estratégia de cache.
- [ ] Evitar diretório global monolítico de queries.

## MOB-034 — Criar padrão para Mutations

- [ ] Organizar mutations por módulo.
- [ ] Definir invalidação.
- [ ] Definir optimistic updates.
- [ ] Definir rollback.
- [ ] Definir tratamento de erros.

## MOB-035 — Configurar Jotai

- [ ] Instalar e configurar Jotai.
- [ ] Organizar atoms por módulo/domínio.
- [ ] Utilizar `shared/state` somente para estado verdadeiramente transversal.
- [ ] Criar exemplo de atom.
- [ ] Documentar quando Jotai não deve ser utilizado.

## MOB-036 — Documentar estratégia de estado

Formalizar:

```text
Backend/cache → TanStack Query
Estado global client-side → Jotai
Estado local → useState/useReducer
```

- [ ] Documentar exemplos.
- [ ] Documentar anti-patterns.
- [ ] Relacionar estado à organização modular.

---
