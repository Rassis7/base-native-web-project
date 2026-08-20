# Qualidade e Developer Experience

> Consolidado no Épico 18 (MOB-142 a MOB-149) e na **ADR-0013 — Qualidade e Developer Experience**.
> Complementa o [mobile-playbook.md](./mobile-playbook.md), que permanece a fonte canônica da arquitetura modular.

## Ferramentas de qualidade (MOB-142 a MOB-146)

| Ferramenta | Configuração | Script |
|---|---|---|
| **ESLint** | `eslint.config.js` (flat, `eslint-config-expo`) | `npm run lint` |
| **Prettier** | `.prettierrc` | `npm run format` / `npm run format:check` |
| **TypeScript** | `tsconfig.json` (strict) | `npm run typecheck` |
| **Pipeline local** | combina lint + typecheck + testes | `npm run validate` |
| **CI** | `.github/workflows/ci.yml` | install · lint · typecheck · tests + secret scanning |

- ESLint: `eslint-config-expo` já integra TypeScript; `no-console: warn` reforça a política de
  logging seguro (épico 17) — o único uso permitido de `console.*` é via `safeLog`
  (`@/shared/observability`), que sanitiza antes de logar.
- Prettier: `.prettierrc` (singleQuote, trailingComma all, printWidth 80).
  `format` escreve; `format:check` valida (usado no fluxo de CI/local se desejado).
- **`validate`** é o comando único de verificação local (MOB-145):
  ```text
  lint → typecheck → tests
  ```
- **CI** (MOB-146): no push para `main` e em PRs roda **Gitleaks** (secret scanning, épico 17)
  e o job `mobile` com `npm ci --legacy-peer-deps` + lint + typecheck + testes em `apps/mobile`.

## Convenções de imports (MOB-147)

- **Aliases** (`tsconfig.json` + `vitest.config.ts`):
  - `@/*` → `apps/mobile/src/*`
  - `@/assets/*` → `apps/mobile/assets/*`
- **Ordem de grupo** nos imports (de mais externo para mais interno):
  1. imports de pacotes (`react`, `expo-*`, libs);
  2. imports relativos locais.
- Prefira importar do **barrel `index.ts`** da pasta (`@/shared/design-system`,
  `@/shared/navigation`, `@/modules/auth`) em vez de caminhos profundos
  (ex.: `@/modules/home/screens/HomeScreen/HomeScreen`).
- **Direção de dependência:** `modules → shared` apenas. `shared` **nunca** importa `modules`.
- Evitar imports profundos inadequados: não importar implementação interna de outro módulo;
  acesse o que o módulo exporta pelo seu barrel.

## Convenções de naming (MOB-148)

| Artefato | Convenção | Exemplo |
|---|---|---|
| **Screen** | `NomeScreen.tsx` em `screens/<NomeScreen>/` + `index.ts` | `LoginScreen.tsx` |
| **Rota** | arquivo em `src/app/...` monta a Screen | `(app)/index.tsx` → `HomeScreen` |
| **Component** | `Nome.tsx` PascalCase, barrel `index.ts` | `Button.tsx`, `Badge.tsx`, `DataList.tsx` |
| **Hook** | `useNome` camelCase | `useLogin.ts`, `useZodForm.ts` |
| **Service** | `NomeService` (objeto) em `services/` | `AuthService.ts` |
| **Schema** | `nomeSchema` em `schemas/` | `loginSchema.ts` |
| **Atom** | `nomeAtom` em `state/` | `sessionAtom.ts` |
| **Type/Interface** | PascalCase; interfaces de contrato em `types/` | `AuthTokens`, `HistoryItem` |
| **Helper/const** | camelCase | `buildHistory`, `parseDeepLink` |

Regras globais (playbook): named exports apenas (nunca `export default`); um componente por
arquivo; screens finas (sem regra de negócio/API); `index.ts` reexportando em cada pasta.

## Organização por módulo/feature (MOB-149)

Decisões para criar, estender ou dividir módulos:

- **Criar um novo módulo** quando existir um domínio coeso e reutilizável (auth, home, settings,
  history) com fluxo `Screen → Hooks → Services → shared/api → Backend`.
- **Adicionar nova Screen** ao módulo existente quando pertence ao mesmo domínio
  (ex.: nova tela de configuração vai em `modules/settings/screens/`).
- **Dividir um módulo** quando ele cresce além de um domínio e passa a misturar responsabilidades
  distintas ou ter acoplamento entre subsets não relacionados.
- **Promover para `shared`** apenas com **reutilização concreta** (≥ 2 consumidores) ou quando é
  infraestrutura transversal (api, design-system, observability, config, session, query, state).
  Nunca antecipar reuso futuro.

Exemplos e anti-patterns:

- ✅ um `SharedButton` usado por `auth`, `settings` e `home` → promover para `shared/design-system`.
- ❌ um helper usado por uma única tela ir para `shared/utils` "por via das dúvidas" — mantenha no módulo.
- ❌ `shared` importar `modules/auth` — quebra a direção de dependência.
- ❌ importar um caminho profundo de outro módulo em vez de seu barrel `index.ts`.

## Referências

- [ADR-0013 — Qualidade e Developer Experience](../adrs/ADR-0013-qualidade-developer-experience.md)
- [mobile-playbook.md](./mobile-playbook.md)
