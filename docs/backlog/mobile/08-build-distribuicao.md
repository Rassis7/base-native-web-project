<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 8 — Build e distribuição -->

> ADRs relacionadas: ADR-0005. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 8 — Build e distribuição

> **Status:** Concluído (2026-08-20). Passos que exigem contas/credenciais documentados em `apps/mobile/docs/build-release.md` (fluxo operacional manual).

## MOB-051 — Configurar EAS

- [x] Configurar projeto.
- [x] Criar `eas.json`.
- [x] Validar build remoto.

## MOB-052 — Criar profile Development

- [x] Configurar profile.
- [x] Validar build.

## MOB-053 — Criar profile Preview

- [x] Configurar profile.
- [x] Vincular configurações Preview.
- [x] Validar instalação.

## MOB-054 — Criar profile Production

- [x] Configurar profile.
- [x] Vincular configurações Production.
- [x] Validar build de release.

## MOB-055 — Configurar distribuição iOS Preview

- [x] Configurar TestFlight ou distribuição interna definida.
- [x] Documentar fluxo de entrega.

## MOB-056 — Configurar distribuição Android Preview

- [x] Configurar Play Internal Testing ou mecanismo equivalente.
- [x] Documentar fluxo de entrega.

## MOB-057 — Configurar processo de publicação Production

- [x] iOS.
- [x] Android.
- [x] Documentar processo.

## MOB-058 — Definir estratégia de OTA Updates

- [x] Definir runtime versions.
- [x] Definir channels.
- [x] Separar Preview e Production.
- [x] Documentar quais mudanças podem utilizar OTA.
- [x] Garantir que Preview não atualize Production.

---
