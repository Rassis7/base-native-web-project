# ADR-0002 — Estrutura definitiva do monorepo

- **Status:** Proposta
- **Data:** 2026-08-17
- **Relacionada:** [ADR-0001 — Arquitetura Base da Plataforma Mobile](ADR-0001-arquitetura-base-plataforma-mobile.md)
- **Backlog:** [Épico 14 — Compartilhamento Web/Mobile e Monorepo](../backlog/mobile/14-compartilhamento-monorepo.md)

## Contexto

A plataforma deverá compartilhar entre Web e Mobile tipos, schemas, clients, validações, regras de negócio, contratos de API, utilitários e, quando fizer sentido, tokens de Design System. A UI não deve ser compartilhada por obrigação.

## Decisão proposta

Adotar um monorepo com apps/web, apps/mobile e packages compartilhados, mantendo dependências explícitas e evitando que packages compartilhados dependam de aplicações.

Packages inicialmente considerados:

- api-client;
- schemas;
- domain;
- design-tokens;
- config;
- utils.

## Alternativas consideradas

- repositórios separados;
- compartilhar código por cópia;
- compartilhar toda a camada de UI.

## Consequências

O monorepo facilita a evolução coordenada dos contratos, mas aumenta a complexidade de build, lint, versionamento e dependências.

## Questões para aceitação

- escolher package manager e ferramenta de workspace;
- definir política de versionamento;
- validar quais módulos realmente possuem reutilização entre Web e Mobile.
