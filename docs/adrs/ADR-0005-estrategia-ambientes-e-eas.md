# ADR-0005 — Estratégia de ambientes e EAS

- **Status:** Aceita
- **Data:** 2026-08-17
- **Atualizada:** 2026-08-20 (Épicos 7 e 8)
- **Relacionada:** [ADR-0001 — Arquitetura Base da Plataforma Mobile](ADR-0001-arquitetura-base-plataforma-mobile.md)
- **Backlog:** [Épicos 7 e 8 — Ambientes e Build/Distribuição](../backlog/mobile/07-ambientes.md), [Build e distribuição](../backlog/mobile/08-build-distribuicao.md)

## Contexto

Development, Preview e Production precisam ser isolados para evitar que testes, analytics, banco, observabilidade ou builds de um ambiente afetem outro.

## Decisão

Utilizar Expo/EAS com perfis separados para Development, Preview e Production. Cada ambiente terá configuração centralizada, API própria e Application ID ou Bundle Identifier distinto.

### Perfis, channels e ambiente

- **Development**: `__DEV__` local, sem channel, sem consumo de OTA updates, config via defaults de `app.config.ts`. EAS profile `development` (development client).
- **Preview**: EAS profile `preview` (`distribution: internal`), channel **`preview`**.
- **Production**: EAS profile `production` (Store), channel **`production`**.
- `EXPO_PUBLIC_ENV` (definida por profile no `eas.json`) resolve `development | preview | production`; sem ela assume `development`.
- Runtime version por `{ "policy": "fingerprint" }` — incompatível nativa gera build nativo, não OTA.

### Identificadores

- Base: variável `APP_BUNDLE_IDENTIFIER_BASE` (ex.: `com.baseweb.mobile`), resolvida em `app.config.ts`.
  - Development → `…base.dev`
  - Preview → `…base.preview`
  - Production → `…base` (sem sufixo)
- A mesma base alimenta `ios.bundleIdentifier` e `android.package`, permitindo instalação simultânea por ambiente.

### Configuração centralizada

- Config dinâmica em `app.config.ts` (substituiu `app.json`); runtime central em `src/shared/config` (`config.env`, `config.apiBaseUrl`, `config.app`, `config.sentry`, `config.posthog`).
- Variáveis embarcadas (`EXPO_PUBLIC_*`) são **públicas** — apenas valores públicos, nunca secrets. Secrets permanecem no backend ou em sistema de gerenciamento de secrets (ex.: segredos EAS).

### OTA

- Channels/runtime versions separados por ambiente (preview não atualiza produção e vice-versa).
- Apenas mudanças de JavaScript/asset vão via OTA; mudanças nativas exigem novo build.

## Alternativas consideradas

- configuração manual por máquina;
- um único ambiente para todos os fluxos;
- distribuir builds sem perfis declarativos.

## Consequências

O fluxo se torna reproduzível e seguro, mas exige governança de perfis, credenciais, channels, releases e configuração por ambiente.

## Questões resolvidas

- nomes definitivos de profiles e channels: `development` / `preview` / `production` e channels `preview` / `production`;
- política de credenciais de assinatura: geridas via EAS (`eas credentials`/`eas secrets`); ver époico 8;
- mudanças distribuíveis via OTA: apenas JS/assets; nativas exigem novo build (ver époico 8).
