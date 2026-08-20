# ADR-0013 — Qualidade e Developer Experience

- **Status:** Aceita
- **Data:** 2026-08-20
- **Relacionada:** [ADR-0001 — Arquitetura Base da Plataforma Mobile](ADR-0001-arquitetura-base-plataforma-mobile.md)
- **Backlog:** [Épico 18 — Qualidade e Developer Experience](../backlog/mobile/18-qualidade-developer-experience.md)

## Contexto

Sem pipeline de qualidade formal, cada contribuição depende de verificação manual. Há risco de
inconsistência de estilo, imports fora de padrão, regressões de tipo e secrets committados sem
detecção automática.

## Decisão

### MOB-142 — ESLint

- Flat config (`eslint.config.js`) sobre `eslint-config-expo` (integra TypeScript).
- Regra `no-console: warn` reforçando que logs passam por `safeLog` (épico 17); `safeLog.ts` é a
  exceção documentada.

### MOB-143 — Prettier

- `prettier` instalado com `.prettierrc` (singleQuote, trailingComma all, printWidth 80).
- Scripts `format` (escreve) e `format:check` (valida).

### MOB-144 — Validação de TypeScript

- `tsconfig` strict existente + script `typecheck` (`tsc --noEmit`); integrado ao CI.

### MOB-145 — Pipeline de validação local

- Script **`validate`** = `lint` + `typecheck` + `test` em um único comando.

### MOB-146 — CI inicial

- `.github/workflows/ci.yml` (GitHub Actions) em push/PR:
  - **Gitleaks** (secret scanning — reforça MOB-140 do épico 17);
  - job `mobile`: `npm ci --legacy-peer-deps` + lint + typecheck + testes em `apps/mobile`.

### MOB-147/148/149 — Convenções

- **Imports** (aliases `@/*`, ordem de grupos, barrils em vez de caminhos profundos, direção
  `modules → shared`) consolidados em `docs/architecture/quality-dx.md`.
- **Naming** (Screens/Components/Hooks/Services/Schemas/Atoms) e **organização por módulo**
  (criar/adicionar/dividir/promover a `shared`) no mesmo doc, complementando o playbook.

## Alternativas consideradas

- Manter verificação manual (sem CI) — rejeitado (depende de disciplina humana).
- Prettier via plugin do ESLint — adotado standalone (ferramenta dedicada, menos acoplamento).
- Husky/git hooks locais de qualidade — não exigido pelo escopo; CI é a porta de entrada obrigatória.

## Consequências

Verificação consistente e automatizada (lint/type/prettier/testes + scanning de secrets), com
custo de manter configs e convenções atualizadas; exige `--legacy-peer-deps` no install por
conflitos de peer deps do ecossistema (Storybook/RN).

## Questões resolvidas

- stack de qualidade (ESLint+Prettier+TS+CI);
- pipeline local único (`validate`);
- integração do secret scanning no CI;
- convenções de imports, naming e organização por módulo.
