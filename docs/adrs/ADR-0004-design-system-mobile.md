# ADR-0004 — Design System Mobile

- **Status:** Proposta
- **Data:** 2026-08-17
- **Relacionada:** [ADR-0001 — Arquitetura Base da Plataforma Mobile](ADR-0001-arquitetura-base-plataforma-mobile.md)
- **Backlog:** [Épico 3 — Design System Mobile](../backlog/mobile/03-design-system.md)

## Contexto

A plataforma precisa oferecer componentes semânticos, consistentes e reutilizáveis, mantendo uma API independente da implementação interna em NativeWind ou React Native Reusables.

## Decisão proposta

Criar o Design System em src/shared/design-system, com tokens, primitives e componentes compostos. Consumidores devem utilizar APIs semânticas e variantes controladas, como variant e size, em vez de dependerem de classes ou detalhes internos.

React Native Reusables será avaliado como base, sem exposição automática da biblioteca ao restante da aplicação.

## Alternativas consideradas

- usar componentes de cada módulo;
- expor diretamente a biblioteca de componentes escolhida;
- compartilhar apenas classes NativeWind.

## Consequências

A abordagem aumenta consistência e acelera novos módulos, mas exige disciplina para evitar abstrações prematuras e componentes genéricos sem reutilização real.

## Questões para aceitação

- fechar tokens iniciais;
- definir contrato de composição;
- selecionar primitives efetivamente aproveitáveis;
- definir estratégia de acessibilidade e testes visuais.
