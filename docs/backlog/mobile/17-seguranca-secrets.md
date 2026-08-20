<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 17 — Segurança e secrets -->

> ADRs relacionadas: ADR-0001. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 17 — Segurança e secrets

> **Status:** Concluído (2026-08-20).
> **Consolidado em:** [docs/architecture/secrets.md](../../architecture/secrets.md) e
> [ADR-0012 — Segurança e secrets](../../adrs/ADR-0012-seguranca-secrets.md).

## MOB-138 — Documentar política de secrets

- [x] Definir o que pode existir no bundle.
- [x] Definir o que deve permanecer no backend.
- [x] Criar exemplos.

## MOB-139 — Auditar configuração por dados sensíveis

Validar ausência de:

- [x] chaves privadas;
- [x] secrets de API;
- [x] credenciais de banco;
- [x] tokens administrativos;
- [x] secrets internos.

## MOB-140 — Criar proteção contra secrets commitados

- [x] `.gitignore`;
- [x] arquivos `.env`;
- [x] estratégia de CI;
- [x] secret scanning quando disponível.

## MOB-141 — Criar política de logging seguro

Impedir logs contendo:

- [x] access tokens;
- [x] refresh tokens;
- [x] senhas;
- [x] headers sensíveis;
- [x] payloads privados.

---
