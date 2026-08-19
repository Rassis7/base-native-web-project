<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 16 — Skill do OpenCode -->

> ADRs relacionadas: ADR-0008. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 16 — Skill do OpenCode

## MOB-116 — Criar Skill Web → React Native/Expo

- [ ] Criar estrutura da Skill.
- [ ] Referenciar ADRs.
- [ ] Definir objetivo e escopo.

## MOB-117 — Ensinar Skill a interpretar intenção de componentes Web

- [ ] Identificar função visual.
- [ ] Identificar interação.
- [ ] Traduzir intenção, não apenas sintaxe.

## MOB-118 — Implementar regras HTML → React Native na Skill

- [ ] Mapear primitives.
- [ ] Impedir tags HTML no código mobile.

## MOB-119 — Implementar regras de eventos Web → Native na Skill

- [ ] `onClick` → `onPress`.
- [ ] Adaptar outros eventos relevantes.

## MOB-120 — Implementar regras React Router → Expo Router

- [ ] Navegação.
- [ ] Params.
- [ ] Links.
- [ ] Redirects.

## MOB-121 — Implementar regras Tailwind → NativeWind

- [ ] Traduzir classes compatíveis.
- [ ] Detectar comportamentos não equivalentes.
- [ ] Preferir Design System quando aplicável.

## MOB-122 — Fazer Skill priorizar Design System

- [ ] Procurar componente existente.
- [ ] Evitar recriação de primitive.
- [ ] Sugerir novo componente somente com reutilização clara.

## MOB-123 — Fazer Skill preservar variants

Exemplo:

```tsx
<Button variant="primary" />
```

- [ ] Preservar contratos semânticos quando possível.

## MOB-124 — Fazer Skill detectar incompatibilidades Web/Mobile

- [ ] APIs do browser.
- [ ] CSS sem equivalente.
- [ ] interação.
- [ ] navegação.
- [ ] layout.

## MOB-125 — Fazer Skill analisar Safe Area

- [ ] Identificar telas afetadas.
- [ ] Aplicar padrão definido.

## MOB-126 — Fazer Skill analisar Keyboard Handling

- [ ] Formulários.
- [ ] Chat.
- [ ] Inputs persistentes.

## MOB-127 — Fazer Skill analisar Gestures

- [ ] Detectar interações dependentes de mouse/hover.
- [ ] Traduzir para padrões mobile.

## MOB-128 — Fazer Skill analisar performance de listas

- [ ] Detectar listas grandes.
- [ ] Evitar `.map` ingênuo quando inadequado.
- [ ] Sugerir lista virtualizada.

## MOB-129 — Implementar guardrail contra regra de negócio em Screen

- [ ] Detectar lógica inadequada.
- [ ] Mover para hook/service/use case do módulo.

## MOB-130 — Implementar guardrail contra API em componente visual

- [ ] Detectar fetch/client direto.
- [ ] Direcionar acesso para service/hook.

## MOB-131 — Implementar guardrail contra duplicação de primitives

- [ ] Consultar Design System.
- [ ] Evitar componentes equivalentes.

## MOB-132 — Implementar guardrail contra criação excessiva de componentes genéricos

- [ ] Exigir reutilização clara.
- [ ] Preferir componente local da Screen quando uso for exclusivo.

## MOB-133 — Implementar guardrail contra repetição excessiva de NativeWind

- [ ] Identificar padrões repetidos.
- [ ] Sugerir abstração quando houver benefício real.

## MOB-134 — Fazer Skill consultar ADRs como fonte arquitetural

- [ ] ADR-0001.
- [ ] ADRs futuras.
- [ ] Priorizar decisões aceitas.

## MOB-135 — Ensinar Skill a respeitar arquitetura modular

A Skill deve compreender:

```text
src/modules/<domain>
src/shared
```

- [ ] Criar novas features no módulo correto.
- [ ] Criar Screen dentro do módulo.
- [ ] Manter componente exclusivo próximo à Screen.
- [ ] Manter componente compartilhado pelo domínio em `module/components`.
- [ ] Manter hooks/services/schemas/state específicos no módulo.
- [ ] Utilizar `shared` apenas quando houver responsabilidade transversal.
- [ ] Evitar dependências internas entre módulos.
- [ ] Respeitar direção `modules → shared`.

## MOB-136 — Criar exemplos Few-Shot Web → Mobile

Incluir:

- [ ] formulário;
- [ ] card;
- [ ] lista;
- [ ] navegação;
- [ ] modal;
- [ ] tela de detalhes;
- [ ] chat;
- [ ] exemplo com múltiplas Screens no mesmo módulo.

## MOB-137 — Criar testes/evals da Skill

Validar que a Skill não:

- [ ] cria APIs diretamente em Screens;
- [ ] ignora Design System;
- [ ] utiliza primitives web;
- [ ] gera navegação web;
- [ ] utiliza armazenamento inseguro;
- [ ] cria arquitetura paralela;
- [ ] move código específico prematuramente para `shared`;
- [ ] cria diretórios técnicos globais substituindo os módulos.

> Consolidar convenções na **ADR-0008 — Convenções para agentes e Skill do OpenCode**.

---
