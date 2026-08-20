# Listas e performance

> Consolidado no Épico 12 (MOB-077 a MOB-080) e na **ADR-0011 — Listas e performance**.

## Escolha do container de lista

| Cenário | Container | Componente |
|---|---|---|
| Listas pequenas (até ~10–20 itens, altura < viewport) | `ScrollView` | `ListScreen` (`@/shared/components/list`) |
| Listas longas / datasets renderizados com virtualização | `FlashList` | `DataList` (`@/shared/components/list`) |
| Chats e grandes históricos | `FlashList` | `DataList` |

### MOB-077 — Listas pequenas (`ScrollView`/`ListScreen`)

- Usar `ListScreen` (envolve `SafeAreaScreen` + `ScrollView`).
- **Limitações documentadas:** `ScrollView` renderiza todos os filhos de uma vez; só usar para conjuntos pequenos e finitos. Não usar para dados que crescem (paginação) ou históricos longos.

### MOB-078 — Listas virtualizadas (`FlatList`/`FlashList`)

- Para dados potencialmente longos, usar **virtualização**.
- **Paginação:** não carregar todo o dataset de uma vez. Use TanStack Query `useInfiniteQuery` para carregar páginas e `onEndReached` no container.
- **Otimizações básicas:**
  - `keyExtractor` com **chave estável** (id do domínio, nunca `index`).
  - **FlashList v2** mede automaticamente o tamanho dos itens (não há `estimatedItemSize`); para itens de altura variável use `getItemType`/`overrideItemLayout` quando necessário.
  - `initialNumToRender`/`windowSize`/`maxToRenderPerBatch` quando aplicável.
  - `renderItem` **memoizado** (componente de item estável).

### MOB-079 — FlashList

- `@shopify/flash-list` está instalado e o wrapper **`DataList`** (`@/shared/components/list`) é a porta de entrada.
- **Critérios de adoção:** requerer virtualização de alto desempenho e itens de altura variável — especialmente **chats** e **grandes históricos**.
- Exemplo de referência: `modules/history/screens/HistoryScreen` (lista virtualizada de 500 itens com item memoizado `HistoryRow`).

## MOB-080 — Guidelines de performance de listas

1. **Evitar renderização integral** de grandes datasets — sempre virtualizar (`FlashList`).
2. **Memoizar** itens e callbacks (`memo` + `useCallback`) para evitar re-renderizações em cascata.
3. **Paginicar** dados de servidor (`useInfiniteQuery`), nunca carregar tudo de uma vez.
4. **Usar keys estáveis** em `keyExtractor` (id do domínio, não índice).
5. **Criar componentes de item eficientes:** itens pequenos, sem lógica pesada, sem `inline arrow` que mude identidade (quando relevante), `numberOfLines` para limitar texto.
6. Evitar `style`/funções criadas a cada render dentro de itens quando afetar o perfil de performance.

## Anti-patterns

- `ScrollView` com centenas/milhares de itens.
- `keyExtractor` baseado em `index` (quebra identidade ao reordenar/filtrar).
- Carregar todo o histórico no mount sem paginação.
- Item de lista pesado (animações/imagens grandes sem memoização) dentro de lista longa.
