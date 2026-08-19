<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 10 — Analytics e Feature Flags -->

> ADRs relacionadas: ADR-0007. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 10 — Analytics e Feature Flags

## MOB-066 — Integrar PostHog

- [ ] Instalar SDK.
- [ ] Configurar provider.
- [ ] Validar captura de evento.

## MOB-067 — Configurar PostHog por ambiente

- [ ] Development.
- [ ] Preview.
- [ ] Production.
- [ ] Garantir isolamento adequado.

## MOB-068 — Criar camada de Analytics

Criar abstração compartilhada evitando chamadas diretas espalhadas pelos módulos.

Exemplo:

```ts
analytics.track(...)
analytics.identify(...)
analytics.reset(...)
```

- [ ] Criar contrato.
- [ ] Criar implementação PostHog.
- [ ] Permitir futura substituição do provider.

## MOB-069 — Definir convenção de eventos

- [ ] Naming convention.
- [ ] Propriedades.
- [ ] Eventos de tela.
- [ ] Eventos de negócio.
- [ ] Regras para dados sensíveis.

## MOB-070 — Criar camada de Feature Flags

Exemplo:

```ts
featureFlags.isEnabled(...)
```

- [ ] Criar abstração.
- [ ] Integrar PostHog.
- [ ] Evitar dependência direta dos módulos ao SDK.

## MOB-071 — Implementar identificação e reset do usuário

- [ ] Identify após autenticação.
- [ ] Atualizar propriedades quando necessário.
- [ ] Reset após logout.

---
