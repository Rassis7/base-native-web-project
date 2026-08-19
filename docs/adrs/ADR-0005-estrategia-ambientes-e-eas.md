# ADR-0005 — Estratégia de ambientes e EAS

- **Status:** Proposta
- **Data:** 2026-08-17
- **Relacionada:** [ADR-0001 — Arquitetura Base da Plataforma Mobile](ADR-0001-arquitetura-base-plataforma-mobile.md)
- **Backlog:** [Épicos 7 e 8 — Ambientes e Build/Distribuição](../backlog/mobile/07-ambientes.md), [Build e distribuição](../backlog/mobile/08-build-distribuicao.md)

## Contexto

Development, Preview e Production precisam ser isolados para evitar que testes, analytics, banco, observabilidade ou builds de um ambiente afetem outro.

## Decisão proposta

Utilizar Expo/EAS com perfis separados para Development, Preview e Production. Cada ambiente terá configuração centralizada, API própria e, quando necessário, Application ID ou Bundle Identifier distinto.

Variáveis embarcadas serão tratadas como públicas. Secrets permanecerão no backend ou em um sistema de gerenciamento de secrets.

OTA Updates deverão usar channels e runtime versions separados, respeitando os limites de compatibilidade da plataforma.

## Alternativas consideradas

- configuração manual por máquina;
- um único ambiente para todos os fluxos;
- distribuir builds sem perfis declarativos.

## Consequências

O fluxo se torna reproduzível e seguro, mas exige governança de perfis, credenciais, channels, releases e configuração por ambiente.

## Questões para aceitação

- definir nomes definitivos de profiles e channels;
- definir política de credenciais de assinatura;
- documentar quais mudanças podem ser distribuídas via OTA.
