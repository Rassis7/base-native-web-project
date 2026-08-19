<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 15 — Tradução Web → React Native -->

> ADRs relacionadas: ADR-0008. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 15 — Tradução Web → React Native

## MOB-110 — Documentar mapa HTML → React Native

Cobrir:

```text
div → View
span → Text
p → Text
button → Pressable/Button
a → Link/Pressable
img → Image
input → TextInput/Input
textarea → TextInput multiline
```

## MOB-111 — Documentar eventos Web → Native

Exemplo:

```text
onClick → onPress
```

- [ ] Cobrir principais eventos.
- [ ] Documentar diferenças comportamentais.

## MOB-112 — Documentar navegação Web → Expo Router

- [ ] React Router.
- [ ] `window.location`.
- [ ] links.
- [ ] parâmetros.
- [ ] rotas protegidas.

## MOB-113 — Documentar armazenamento Web → Mobile

Cobrir:

- [ ] `localStorage`;
- [ ] AsyncStorage;
- [ ] SecureStore;
- [ ] critérios de segurança.

## MOB-114 — Documentar scrolling Web → Mobile

Cobrir:

- [ ] ScrollView;
- [ ] FlatList;
- [ ] FlashList;
- [ ] critérios de escolha.

## MOB-115 — Documentar diferenças de UX Web/Mobile

Cobrir:

- [ ] teclado;
- [ ] safe areas;
- [ ] gestures;
- [ ] navegação;
- [ ] listas;
- [ ] performance;
- [ ] comportamento nativo.

---
