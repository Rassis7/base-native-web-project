<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 7 — Ambientes -->

> ADRs relacionadas: ADR-0005. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 7 — Ambientes

> **Status:** Concluído (2026-08-20).

## MOB-045 — Configurar ambiente Development

- [x] API Development.
- [x] Identificação do ambiente.
- [x] Logs de desenvolvimento.
- [x] Configurações específicas.
- [x] Build de desenvolvimento.

## MOB-046 — Configurar ambiente Preview

- [x] API Preview.
- [x] Backend isolado.
- [x] Banco isolado.
- [x] Analytics isolado.
- [x] Sentry identificado como Preview.
- [x] Configuração própria do app.

## MOB-047 — Configurar ambiente Production

- [x] API Production.
- [x] Banco de produção.
- [x] Analytics Production.
- [x] Sentry Production.
- [x] Configurações de release.

## MOB-048 — Configurar Application ID / Bundle Identifier por ambiente

- [x] Definir identificador Preview.
- [x] Definir identificador Production.
- [x] Garantir possibilidade de instalação simultânea quando necessário.

## MOB-049 — Criar módulo central de configuração

Criar configuração transversal em `shared/config`.

Exemplo:

```ts
config.env;
config.apiBaseUrl;
config.sentry;
config.posthog;
```

- [x] Centralizar acesso a variáveis.
- [x] Evitar leitura direta de env espalhada pelos módulos.

## MOB-050 — Validar exposição de variáveis

- [x] Identificar variáveis embarcadas.
- [x] Garantir que somente valores públicos estejam disponíveis.
- [x] Documentar explicitamente que secrets não podem ser armazenados no app.

> Consolidar detalhes na **ADR-0005 — Estratégia de ambientes e EAS**.

---
