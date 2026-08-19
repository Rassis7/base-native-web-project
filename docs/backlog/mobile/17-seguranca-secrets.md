<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 17 — Segurança e secrets -->

> ADRs relacionadas: ADR-0001. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 17 — Segurança e secrets

## MOB-138 — Documentar política de secrets

- [ ] Definir o que pode existir no bundle.
- [ ] Definir o que deve permanecer no backend.
- [ ] Criar exemplos.

## MOB-139 — Auditar configuração por dados sensíveis

Validar ausência de:

- [ ] chaves privadas;
- [ ] secrets de API;
- [ ] credenciais de banco;
- [ ] tokens administrativos;
- [ ] secrets internos.

## MOB-140 — Criar proteção contra secrets commitados

- [ ] `.gitignore`;
- [ ] arquivos `.env`;
- [ ] estratégia de CI;
- [ ] secret scanning quando disponível.

## MOB-141 — Criar política de logging seguro

Impedir logs contendo:

- [ ] access tokens;
- [ ] refresh tokens;
- [ ] senhas;
- [ ] headers sensíveis;
- [ ] payloads privados.

---
