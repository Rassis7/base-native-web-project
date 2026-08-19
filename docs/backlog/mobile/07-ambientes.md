<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 7 — Ambientes -->

> ADRs relacionadas: ADR-0005. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 7 — Ambientes

## MOB-045 — Configurar ambiente Development

- [ ] API Development.
- [ ] Identificação do ambiente.
- [ ] Logs de desenvolvimento.
- [ ] Configurações específicas.
- [ ] Build de desenvolvimento.

## MOB-046 — Configurar ambiente Preview

- [ ] API Preview.
- [ ] Backend isolado.
- [ ] Banco isolado.
- [ ] Analytics isolado.
- [ ] Sentry identificado como Preview.
- [ ] Configuração própria do app.

## MOB-047 — Configurar ambiente Production

- [ ] API Production.
- [ ] Banco de produção.
- [ ] Analytics Production.
- [ ] Sentry Production.
- [ ] Configurações de release.

## MOB-048 — Configurar Application ID / Bundle Identifier por ambiente

- [ ] Definir identificador Preview.
- [ ] Definir identificador Production.
- [ ] Garantir possibilidade de instalação simultânea quando necessário.

## MOB-049 — Criar módulo central de configuração

Criar configuração transversal em `shared/config`.

Exemplo:

```ts
config.env;
config.apiBaseUrl;
config.sentry;
config.posthog;
```

- [ ] Centralizar acesso a variáveis.
- [ ] Evitar leitura direta de env espalhada pelos módulos.

## MOB-050 — Validar exposição de variáveis

- [ ] Identificar variáveis embarcadas.
- [ ] Garantir que somente valores públicos estejam disponíveis.
- [ ] Documentar explicitamente que secrets não podem ser armazenados no app.

> Consolidar detalhes na **ADR-0005 — Estratégia de ambientes e EAS**.

---
