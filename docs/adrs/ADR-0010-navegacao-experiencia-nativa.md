# ADR-0010 — Navegação e experiência nativa

- **Status:** Aceita
- **Data:** 2026-08-20
- **Relacionada:** [ADR-0001 — Arquitetura Base da Plataforma Mobile](ADR-0001-arquitetura-base-plataforma-mobile.md)
- **Backlog:** [Épico 11 — Navegação e experiência nativa](../backlog/mobile/11-navegacao-experiencia-nativa.md)

## Contexto

A plataforma precisa de convenções consistentes de navegação (Expo Router), safe areas, tratamento de teclado, deep links e gestures nativas, evitando que cada tela trate esses aspectos de forma isolada e inconsistente.

## Decisão

### Safe Area (MOB-072)

- `SafeAreaProvider` configurado uma única vez no root layout.
- Telas usam o componente convenção `SafeAreaScreen` (`@/shared/components/safe-area`), em vez de `useSafeAreaInsets()` disperso.

### Keyboard Handling (MOB-073)

- Telas com inputs usam `KeyboardScreen` (`@/shared/components/keyboard`), combinando `KeyboardAvoidingView` + `ScrollView` + `SafeAreaScreen`.
- iOS: `behavior="padding"`. Android: sem `behavior` (default `adjustResize`).
- Chats são caso especial (estratégia própria; ver Épico 12).

### Convenções de navegação (MOB-074)

- Arquivos de rota (`src/app/**`) permanecem finos: apenas montam a Screen do módulo.
- Navegação programática via helper `navigation` (`@/shared/navigation`): `push`, `replace`, `back`, `present`.
- Grupos de rotas: `(auth)` (redireciona `/` se autenticado), `(app)` (protegido, redireciona `/login` se desautenticado), `(public)`.
- Modal routes declaradas via `presentation: 'modal'` no Stack do grupo.

### Deep Links (MOB-075)

- Scheme do app: `mobile`.
- Parsing centralizado em `parseDeepLink`; hook `useDeepLink` escuta eventos de URL e navega para rota tipada.
- Navegação apenas para caminhos em allowlist.

### Gestures (MOB-076)

- `GestureHandlerRootView` na raiz; gestures com React Native Gesture Handler + Reanimated.
- `Sheet` do Design System como referência; evitar abstrações web inadequadas.

## Alternativas consideradas

- tratar safe area/teclado/navegação per-tela, sem convenções globais;
- adotar bibliotecas de gesture/navegação adicionais sem necessidade real;
- navegação para deep links sem allowlist.

## Consequências

Consistência e menor duplicação, com custo de manter os helpers compartilhados e a documentação de convenções atualizada.

## Questões resolvidas

- estrutura de grupos de rotas protegidas (`(app)`, `(auth)`, `(public)`) e relação Expo Router ↔ Screens;
- estratégia de keyboard por plataforma e exceção para chats;
- allowlist de deep links e helper de parsing centralizado.
