<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 14 — Compartilhamento Web/Mobile e Monorepo -->

> ADRs relacionadas: ADR-0002. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 14 — Compartilhamento Web/Mobile e Monorepo

## MOB-099 — Definir estrutura definitiva do monorepo

Avaliar:

```text
apps/
  web/
  mobile/

packages/
  api-client/
  schemas/
  domain/
  design-tokens/
  config/
  utils/
```

A organização modular de `apps/mobile/src/modules` deve permanecer mesmo dentro do monorepo.

## MOB-100 — Criar package `api-client`

- [ ] Definir contratos compartilháveis.
- [ ] Evitar dependências específicas de UI.

## MOB-101 — Criar package `schemas`

- [ ] Compartilhar schemas realmente comuns.
- [ ] Evitar mover schemas específicos de módulo sem necessidade.

## MOB-102 — Criar package `domain`

- [ ] Compartilhar regras de negócio independentes de UI.
- [ ] Manter domínio desacoplado de React Native.

## MOB-103 — Criar package `design-tokens`

- [ ] Compartilhar tokens quando fizer sentido.
- [ ] Permitir UI diferente entre web e mobile.

## MOB-104 — Criar package `config`

- [ ] Compartilhar configurações não específicas de runtime quando aplicável.

## MOB-105 — Criar package `utils`

- [ ] Compartilhar utilitários independentes de plataforma.

## MOB-106 — Definir regras de dependência entre packages

- [ ] Evitar dependências circulares.
- [ ] Evitar dependências de UI em packages de domínio.
- [ ] Documentar fronteiras.

## MOB-107 — Configurar TypeScript compartilhado no monorepo

- [ ] Criar base config.
- [ ] Permitir extensões por app/package.

## MOB-108 — Configurar lint/build por package

- [ ] Scripts.
- [ ] Dependências.
- [ ] CI.

## MOB-109 — Validar compartilhamento Web → Mobile

Criar caso real compartilhando:

- [ ] schema;
- [ ] tipo;
- [ ] API client;
- [ ] regra de domínio.

Sem compartilhar UI artificialmente.

> Consolidar decisão na **ADR-0002 — Estrutura definitiva do monorepo**.

---
