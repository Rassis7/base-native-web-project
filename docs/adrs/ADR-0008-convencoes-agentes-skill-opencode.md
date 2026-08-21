# ADR-0008 — Convenções para agentes e Skill do OpenCode

- **Status:** Proposta
- **Data:** 2026-08-17
- **Relacionada:** [ADR-0001 — Arquitetura Base da Plataforma Mobile](ADR-0001-arquitetura-base-plataforma-mobile.md)
- **Backlog:** [Épico 16 — Skill do OpenCode](../backlog/mobile/16-skill-opencode.md)

## Contexto

A IA será utilizada intensamente na conversão de padrões Web para React Native e na criação de funcionalidades. Sem limites explícitos, ela pode gerar regra de negócio em Screens, chamadas de API em componentes visuais, duplicação de primitives ou código web incompatível com o comportamento nativo.

## Decisão proposta

Criar uma Skill orientada por intenção que:

- consulte as ADRs como fonte arquitetural;
- preserve a organização modular;
- priorize o Design System;
- converta HTML, eventos, navegação e Tailwind para equivalentes nativos;
- avalie safe areas, teclado, gestures e performance de listas;
- sinalize incompatibilidades e violações arquiteturais.

A Skill deve orientar e validar o trabalho, sem substituir decisões arquiteturais humanas.

## Alternativas consideradas

- conversão puramente sintática;
- prompts soltos sem guardrails;
- permitir que cada projeto crie sua própria arquitetura paralela.

## Consequências

A abordagem aumenta consistência e produtividade, mas requer exemplos, testes/evals, atualização contínua e uma política clara para conflitos entre a Skill e decisões registradas nas ADRs.

## Questões para aceitação

- definir formato e localização da Skill;
- definir guardrails verificáveis;
- criar conjunto inicial de exemplos Web → Mobile;
- estabelecer testes de regressão e critérios de qualidade.

## Implementação (Épico 16)

- **Localização:** Skill local do repositório em
  `apps/../../.opencode/skills/web-to-react-native/SKILL.md`
  (nome `web-to-react-native`), versionada junto do projeto e das ADRs.
- **Conteúdo:** regras de conversão orientadas por intenção (HTML → primitives,
  eventos, React Router → Expo Router, Tailwind → NativeWind + Design System),
  detecção de incompatibilidades (safe area, teclado, gestures, listas) e guardrails
  arquiteturais (regra de negócio fora de Screens, API fora de componentes visuais,
  sem duplicação de primitives, sem diretórios técnicos globais).
- **Exemplos few-shot:** `examples/form|card|list|navigation|modal|details|chat|multi-screen`.
- **Evals:** `evals/README.md` com critérios de regressão (PASS/FAIL).
- **Fonte de verdade:** ADR-0001, ADR-0008, ADR-0009, ADR-0010, ADR-0011.
