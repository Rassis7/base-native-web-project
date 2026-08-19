<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 13 — Base arquitetural para Chat/IA -->

> ADRs relacionadas: ADR-0006. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 13 — Base arquitetural para Chat/IA

O domínio de chat deve ser implementado como módulo próprio:

```text
src/modules/chat/
  screens/
  components/
  hooks/
  services/
  schemas/
  state/
  types/
```

## MOB-081 — Definir modelo de domínio de Conversation

- [ ] Definir identificador.
- [ ] Definir metadados.
- [ ] Definir timestamps.
- [ ] Definir paginação quando aplicável.

## MOB-082 — Definir modelo de domínio de Message

O modelo deve suportar:

- [ ] usuário;
- [ ] assistente;
- [ ] status;
- [ ] timestamp;
- [ ] anexos;
- [ ] erro;
- [ ] identificação da mensagem.

## MOB-083 — Implementar listagem performática de mensagens

- [ ] Utilizar lista virtualizada adequada.
- [ ] Criar item de mensagem eficiente.
- [ ] Tratar atualização durante streaming.

## MOB-084 — Implementar paginação do histórico

- [ ] Buscar páginas anteriores.
- [ ] Integrar TanStack Query.
- [ ] Preservar posição de scroll.

## MOB-085 — Implementar envio de mensagem

- [ ] Criar service.
- [ ] Criar hook/controller.
- [ ] Integrar Screen.
- [ ] Tratar loading e erros.

## MOB-086 — Implementar mensagem otimista

- [ ] Inserir mensagem local imediatamente.
- [ ] Conciliar com resposta do backend.
- [ ] Tratar rollback/falha.

## MOB-087 — Implementar estados de mensagem

Exemplo:

```text
sending
sent
streaming
failed
```

- [ ] Definir enum/union.
- [ ] Refletir estado na UI.

## MOB-088 — Implementar retry por mensagem

- [ ] Permitir retry de mensagem com falha.
- [ ] Evitar duplicação indevida.

## MOB-089 — Implementar streaming de resposta

- [ ] Definir protocolo.
- [ ] Atualizar mensagem incrementalmente.
- [ ] Tratar finalização.

## MOB-090 — Implementar cancelamento de streaming/request

- [ ] Permitir cancelamento.
- [ ] Liberar recursos.
- [ ] Atualizar estado da mensagem.

## MOB-091 — Implementar persistência de conversas

- [ ] Integrar backend.
- [ ] Definir estratégia de cache.
- [ ] Restaurar histórico.

## MOB-092 — Implementar tratamento de falha durante streaming

- [ ] Preservar conteúdo parcial quando adequado.
- [ ] Exibir estado de erro.
- [ ] Permitir retry.

## MOB-093 — Preparar suporte a anexos

- [ ] Definir modelo.
- [ ] Definir estados de upload.
- [ ] Preparar UI.
- [ ] Preparar service.

## MOB-094 — Implementar comportamento de teclado específico do chat

- [ ] Manter composer utilizável.
- [ ] Tratar abertura/fechamento.
- [ ] Validar iOS e Android.

## MOB-095 — Implementar comportamento de Safe Area no chat

- [ ] Header.
- [ ] Lista.
- [ ] Composer.
- [ ] Teclado.

## MOB-096 — Preparar Deep Links para conversas

- [ ] Definir formato.
- [ ] Abrir conversa correta.
- [ ] Tratar conversa inexistente.

## MOB-097 — Preparar arquitetura para Push Notifications

- [ ] Definir integração futura.
- [ ] Preparar navegação para conversa.
- [ ] Não acoplar UI ao provider.

## MOB-098 — Abstrair protocolo de IA da camada visual

- [ ] UI não deve depender de OpenAI, Anthropic ou outro provider.
- [ ] Definir contrato de backend.
- [ ] Manter provider/modelo fora da camada visual.

> Arquitetura definitiva deve ser documentada na **ADR-0006 — Arquitetura do chat e streaming**.

---
