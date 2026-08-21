# Architecture decisions (ADRs) — Context for AI

> Index of the architecture decision records with **real status** (read from the ADR headers).
> The full ADR texts live in git history (they were archived when the `docs/` folder was
> consolidated here). This file is the working index; their knowledge is distilled across the
> sibling files in this folder.

## Important note on status

- **Accepted** = canonical decision. **Proposed** = under evaluation (treat with caution).
- **Proposed ≠ not implemented.** Some Proposed ADRs are already **implemented in code**
  (e.g. ADR-0008 — the Skill is delivered; ADR-0009 — the modular structure is the codebase
  basis). Check the code before discarding an ADR because it is Proposed.

## ADR index

| ADR | Decision | Status | Summary |
|---|---|---|---|
| 0001 | Base architecture of the mobile platform | **Accepted** | Canonical source. Layer flow, stack (RN+Expo+Router+TS+NativeWind), TanStack Query, Jotai, SecureStore, Sentry, QA. Skill proposal and 10 AI guardrails. |
| 0002 | Definitive monorepo structure | Proposed | `apps/` + shared `packages/` (types, schemas, contracts); UI not shared by obligation. |
| 0003 | Authentication and session strategy | **Accepted** | Access in memory (Jotai) + refresh in SecureStore (`auth.refreshToken`), rotation, single-flight. |
| 0004 | Mobile Design System | Proposed | DS in `src/shared/design-system` with tokens + semantic variants. |
| 0005 | Environments and EAS strategy | **Accepted** | Dev/Preview/Production isolated; `runtimeVersion: fingerprint`. |
| 0006 | Chat and streaming architecture | Proposed | `Conversation`/`Message` as domain; UI unaware of AI provider; **streaming protocol still undecided**. |
| 0007 | Observability and analytics | **Accepted** | Centered Sentry in `@/shared/observability`; sanitization; PostHog pending. |
| 0008 | Conventions for agents and OpenCode Skill | Proposed | Local `web-to-react-native` Skill in `.opencode/skills/`; orients and validates, never replaces human decisions; ADR wins on conflict. **Implemented.** |
| 0009 | Modular structure of the mobile app | Proposed | Domain modules + `shared`; `modules → shared`. **Implemented.** |
| 0010 | Navigation and native experience | **Accepted** | SafeAreaScreen, KeyboardScreen, `navigation` helper, deep links with allowlist. |
| 0011 | Lists and performance | **Accepted** | FlashList/DataList, pagination, stable keys. |
| 0012 | Security and secrets | **Accepted** | Only `EXPO_PUBLIC_*` in the bundle; `safeLog`; gitleaks in CI. |
| 0013 | Quality and Developer Experience | **Accepted** | ESLint/Prettier/TS strict/`validate`; CI with gitleaks. |

> Always confirm the **header of the ADR file** (now archived in git history), not an index that
> may drift. ADR-0001 is always the canonical source; on conflict, the ADR wins.

## Where each ADR's guidance lives now

- Modular structure, layers, state, DS, navigation, lists, environments, observability,
  monorepo, chat: [`architecture.md`](./architecture.md).
- Stack, dependencies and scripts: [`stack.md`](./stack.md).
- Writing code (conventions, permissions, forms/queries/mutations): [`code-standards.md`](./code-standards.md).
- Secrets and safe logging: [`secrets.md`](./secrets.md).
- Key flows (login, 401+refresh, build/OTA, logout): [`flows.md`](./flows.md).
- Forbidden patterns: [`limits.md`](./limits.md).

## New-ADR convention

```
ADR-<NNNN>-<slug>.md
```

- `<NNNN>` zero-padded 4 digits, sequential (next = **ADR-0014**).
- `<slug>` lowercase, no accents, hyphens, ≤ 50 characters.
- Header with `Status` (Proposta | Aceita), `Data`, `Relacionada` (ADR-0001) and `Backlog`.
- MADR sections: `Context → Decision → Alternatives considered → Consequences`.
- Keep `Proposta` until accepted in review; add the new entry to this index and reevaluate the
  next ADR number.
