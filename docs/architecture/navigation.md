# Navegação e experiência nativa

> Consolidado no Épico 11 (MOB-072 a MOB-076) e na **ADR-0010 — Navegação e experiência nativa**.

## Safe Area (MOB-072)

- O **`SafeAreaProvider`** é configurado **uma única vez** no root layout (`src/app/_layout.tsx`).
- Telas devem usar o componente convenção **`SafeAreaScreen`** (`@/shared/components/safe-area`) em vez de aplicar insets manualmente.
- Por padrão aplica insets em todas as bordas; use a prop `edges` para desativar regiões específicas (ex.: telas com tab bar ou nodem headless).
- **Nunca** chame `useSafeAreaInsets()` disperso por múltiplos lugares quando `SafeAreaScreen` já resolve o caso.

## Keyboard Handling (MOB-073)

- Telas com inputs usam **`KeyboardScreen`** (`@/shared/components/keyboard`), que combina `KeyboardAvoidingView` + `ScrollView` + `SafeAreaScreen`.
- Comportamento por plataforma:
  - **iOS** → `behavior="padding"` (o teclado sobrepõe; elevar o conteúdo).
  - **Android** → sem `behavior` (default `adjustResize` já redimensiona a viewport).
- Formulários curtos: `keyboardShouldPersistTaps="handled"` para não fechar o teclado ao tocar nos campos.
- **Chats** são um caso especial: não use `KeyboardAvoidingView` com offset fixo; avalie `Keyboard` events + `keyboardVerticalOffset` ou a estratégia do próprio container de mensagens (ver Épico 12/chat).

## Convenções de navegação (MOB-074)

Relação **Expo Router (rotas) ↔ Screens (módulos)**:

- Arquivos de rota em `src/app/**` são **finos**: apenas montam a Screen do módulo. Nunca contêm regra de negócio.
- A navegação programática passa pelo helper **`navigation`** (`@/shared/navigation`):
  - `navigation.push(href)` — empilha.
  - `navigation.replace(href)` — substitui (usado em fluxos de auth/logout).
  - `navigation.back()` — volta.
  - `navigation.present(href)` — abre rota (configurada como `modal` no Stack quando aplicável).

### Grupos de rotas

- `(auth)` — telas de autenticação; redireciona para `/` se já autenticado.
- `(app)` — **rotas protegidas**; exige sessão autenticada, senão redireciona para `/login`.
- `(public)` — rotas acessíveis sem autenticação.

### Modal routes

- Declare `<Stack.Screen name="..." options={{ presentation: 'modal' }} />` no layout do grupo.
- A rota permanece um arquivo fino; a Screen do módulo só se preocupa com a UI.

## Deep Links (MOB-075)

- O scheme do app é **`mobile`** (`app.config.ts`).
- Parsing centralizado em **`parseDeepLink`** (`@/shared/navigation/deepLinks`): converte a URL do link em `{ path, params, action }` e mapeia para uma rota Expo Router tipada (`Href`).
- O hook **`useDeepLink`** escuta o evento `url` (inicial + subsequente) e navega para a rota correspondente.
- Sempre validar o caminho em um allowlist de rotas (nunca navegar para caminhos arbitrários/não mapeados).

## Gestures (MOB-076)

- **`GestureHandlerRootView`** já envolve a árvore inteira no root layout.
- Gestures são implementados com **React Native Gesture Handler + Reanimated** (já instalados).
- O `Sheet` do Design System é a referência para gestos de arraste.
- **Evite** abstrações web inadequadas (ex.: simular drag com `onScroll`/`onTouchMove` em vez de gesture recognizers nativos).
- Adote bibliotecas adicionais apenas quando houver necessidade concreta e benefício real.
