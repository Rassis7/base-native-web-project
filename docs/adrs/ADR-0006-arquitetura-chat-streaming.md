# ADR-0006 — Arquitetura do chat e streaming

- **Status:** Proposta
- **Data:** 2026-08-17
- **Relacionada:** [ADR-0001 — Arquitetura Base da Plataforma Mobile](ADR-0001-arquitetura-base-plataforma-mobile.md)
- **Backlog:** [Épico 13 — Base arquitetural para Chat/IA](../backlog/mobile/13-chat-ia.md)

## Contexto

O primeiro caso de uso relevante envolve conversas com IA, histórico paginado, respostas em streaming, cancelamento, retry, mensagens otimistas, anexos e comportamento nativo de teclado, safe area e listas.

## Decisão proposta

Modelar Conversation e Message como conceitos de domínio. A UI deverá consumir hooks/controllers do módulo chat; services deverão encapsular protocolo, paginação, streaming e persistência; a camada visual não deverá conhecer o provedor ou modelo de IA.

O backend deverá abstrair provedores e modelos sempre que possível. O cliente deverá tratar estados de envio, falha, cancelamento e retry por mensagem.

## Alternativas consideradas

- acoplar a UI diretamente ao SDK do provedor;
- tratar cada resposta como uma requisição simples sem streaming;
- armazenar o histórico somente no estado local do componente.

## Consequências

A separação permite trocar provedores e testar o domínio, mas exige um protocolo claro para eventos de streaming, reconexão, cancelamento e consistência do histórico.

## Questões para aceitação

- definir protocolo de streaming;
- definir política de persistência e paginação;
- definir comportamento offline e reconexão;
- decidir suporte inicial a anexos e push notifications.
