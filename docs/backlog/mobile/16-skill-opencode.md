<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 16 — Skill do OpenCode -->

> ADRs relacionadas: ADR-0008. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 16 — Skill do OpenCode

> **Status:** Concluído (2026-08-20). Skill criada em `.opencode/skills/web-to-react-native/`.

## MOB-116 — Criar Skill Web → React Native/Expo

- [x] Criar estrutura da Skill.
- [x] Referenciar ADRs.
- [x] Definir objetivo e escopo.

## MOB-117 — Ensinar Skill a interpretar intenção de componentes Web

- [x] Identificar função visual.
- [x] Identificar interação.
- [x] Traduzir intenção, não apenas sintaxe.

## MOB-118 — Implementar regras HTML → React Native na Skill

- [x] Mapear primitives.
- [x] Impedir tags HTML no código mobile.

## MOB-119 — Implementar regras de eventos Web → Native na Skill

- [x] `onClick` → `onPress`.
- [x] Adaptar outros eventos relevantes.

## MOB-120 — Implementar regras React Router → Expo Router

- [x] Navegação.
- [x] Params.
- [x] Links.
- [x] Redirects.

## MOB-121 — Implementar regras Tailwind → NativeWind

- [x] Traduzir classes compatíveis.
- [x] Detectar comportamentos não equivalentes.
- [x] Preferir Design System quando aplicável.

## MOB-122 — Fazer Skill priorizar Design System

- [x] Procurar componente existente.
- [x] Evitar recriação de primitive.
- [x] Sugerir novo componente somente com reutilização clara.

## MOB-123 — Fazer Skill preservar variants

Exemplo:

```tsx
<Button variant="primary" />
```

- [x] Preservar contratos semânticos quando possível.

## MOB-124 — Fazer Skill detectar incompatibilidades Web/Mobile

- [x] APIs do browser.
- [x] CSS sem equivalente.
- [x] interação.
- [x] navegação.
- [x] layout.

## MOB-125 — Fazer Skill analisar Safe Area

- [x] Identificar telas afetadas.
- [x] Aplicar padrão definido.

## MOB-126 — Fazer Skill analisar Keyboard Handling

- [x] Formulários.
- [x] Chat.
- [x] Inputs persistentes.

## MOB-127 — Fazer Skill analisar Gestures

- [x] Detectar interações dependentes de mouse/hover.
- [x] Traduzir para padrões mobile.

## MOB-128 — Fazer Skill analisar performance de listas

- [x] Detectar listas grandes.
- [x] Evitar `.map` ingênuo quando inadequado.
- [x] Sugerir lista virtualizada.

## MOB-129 — Implementar guardrail contra regra de negócio em Screen

- [x] Detectar lógica inadequada.
- [x] Mover para hook/service/use case do módulo.

## MOB-130 — Implementar guardrail contra API em componente visual

- [x] Detectar fetch/client direto.
- [x] Direcionar acesso para service/hook.

## MOB-131 — Implementar guardrail contra duplicação de primitives

- [x] Consultar Design System.
- [x] Evitar componentes equivalentes.

## MOB-132 — Implementar guardrail contra criação excessiva de componentes genéricos

- [x] Exigir reutilização clara.
- [x] Preferir componente local da Screen quando uso for exclusivo.

## MOB-133 — Implementar guardrail contra repetição excessiva de NativeWind

- [x] Identificar padrões repetidos.
- [x] Sugerir abstração quando houver benefício real.

## MOB-134 — Fazer Skill consultar ADRs como fonte arquitetural

- [x] ADR-0001.
- [x] ADRs futuras.
- [x] Priorizar decisões aceitas.

## MOB-135 — Ensinar Skill a respeitar arquitetura modular

A Skill deve compreender:

```text
src/modules/<domain>
src/shared
```

- [x] Criar novas features no módulo correto.
- [x] Criar Screen dentro do módulo.
- [x] Manter componente exclusivo próximo à Screen.
- [x] Manter componente compartilhado pelo domínio em `module/components`.
- [x] Manter hooks/services/schemas/state específicos no módulo.
- [x] Utilizar `shared` apenas quando houver responsabilidade transversal.
- [x] Evitar dependências internas entre módulos.
- [x] Respeitar direção `modules → shared`.

## MOB-136 — Criar exemplos Few-Shot Web → Mobile

Incluir:

- [x] formulário;
- [x] card;
- [x] lista;
- [x] navegação;
- [x] modal;
- [x] tela de detalhes;
- [x] chat;
- [x] exemplo com múltiplas Screens no mesmo módulo.

## MOB-137 — Criar testes/evals da Skill

Validar que a Skill não:

- [x] cria APIs diretamente em Screens;
- [x] ignora Design System;
- [x] utiliza primitives web;
- [x] gera navegação web;
- [x] utiliza armazenamento inseguro;
- [x] cria arquitetura paralela;
- [x] move código específico prematuramente para `shared`;
- [x] cria diretórios técnicos globais substituindo os módulos.

> Consolidar convenções na **ADR-0008 — Convenções para agentes e Skill do OpenCode**.

---
