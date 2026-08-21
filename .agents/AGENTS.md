# AI Context — Entry Point

This folder is the single source of architectural and operational documentation for the
project. Read [the root `AGENTS.md`](../AGENTS.md) first — it is the global entry point with
the source-of-truth hierarchy, architecture overview and the AI directive.

Then go deeper in the sibling files below. Every fact in these files traces to the ADRs and
to the code under `apps/mobile/src/`; nothing is invented.

## Sibling files

| File | Content |
|---|---|
| [`architecture.md`](./architecture.md) | How code is organized: modules, `shared`, layers, dependency direction, state, navigation, lists, environments (with diagrams) |
| [`stack.md`](./stack.md) | Full stack, key dependencies and scripts (React Native, Expo SDK 57, tooling) |
| [`code-standards.md`](./code-standards.md) | How to write code: conventions, naming, imports, module organization, layer prohibitions, forms/queries/mutations |
| [`secrets.md`](./secrets.md) | Secret handling: what may enter the bundle, forbidden values, safe logging and sanitizers |
| [`decisions.md`](./decisions.md) | Index of all ADRs (0001–0013) with real statuses, summaries and the new-ADR convention |
| [`flows.md`](./flows.md) | Key flows in Mermaid: login/hydration, 401+refresh single-flight, build/OTA, logout |
| [`limits.md`](./limits.md) | Exhaustive list of forbidden patterns and anti-patterns |
| [`maintenance.md`](./maintenance.md) | Checklist to keep this documentation and the code in sync |

> Note: the previous `docs/` folder was consolidated into this one. If you see a reference to
> `docs/` that does not resolve, treat it as stale and report it (see
> [`maintenance.md`](./maintenance.md)).
