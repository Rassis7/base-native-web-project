# ADR-0011 — Listas e performance

- **Status:** Aceita
- **Data:** 2026-08-20
- **Relacionada:** [ADR-0001 — Arquitetura Base da Plataforma Mobile](ADR-0001-arquitetura-base-plataforma-mobile.md)
- **Backlog:** [Épico 12 — Listas e performance](../backlog/mobile/12-listas-performance.md)

## Contexto

Chats, históricos e listas extensas exigem renderização performática. Sem padrões explícitos, há risco de `ScrollView` para datasets grandes, `keyExtractor` por índice e ausência de paginação/memoização.

## Decisão

### MOB-077 — Lista pequena (`ScrollView`/`ListScreen`)

- Conjuntos pequenos e finitos usam `ListScreen` (`@/shared/components/list`), que combina `SafeAreaScreen` + `ScrollView`.
- Limitação documentada: não usar para dados que crescem.

### MOB-078 — Lista virtualizada

- Datasets longos usam virtualização com **paginação** (TanStack Query `useInfiniteQuery`) e otimizações: `keyExtractor` estável, `renderItem` memoizado (FlashList v2 mede o tamanho automaticamente).

### MOB-079 — FlashList

- `@shopify/flash-list` instalado; wrapper **`DataList`** como porta de entrada.
- Adoção justificada para virtualização de alta performance e altura variável — **chats** e **grandes históricos**.
- Exemplo de referência: `modules/history`.

### MOB-080 — Guidelines

- Evitar renderização integral de grandes datasets; memoizar itens; paginar; keys estáveis; componentes de item eficientes. Consolidado em `docs/architecture/lists-performance.md`.

## Alternativas consideradas

- `ScrollView` para todos os casos;
- usar `FlatList` do RN em vez de FlashList;
- carregar datasets completos no mount sem paginação.

## Consequências

Melhor performance e consistência, com custo de manter o wrapper `DataList`, critérios de adoção e as guidelines atualizadas.

## Questões resolvidas

- container padrão por cenário (ScrollView vs virundualizado);
- adoção de FlashList e critérios (chat/históricos);
- convenções de paginação, memoização e keys estáveis.
