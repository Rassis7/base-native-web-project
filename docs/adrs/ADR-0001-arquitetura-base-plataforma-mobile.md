# ADR-0001 — Arquitetura Base da Plataforma Mobile

- **Status:** Aceita
- **Data:** 2026-08-14
- **Escopo:** Plataforma base reutilizável para aplicações mobile em React Native

## Contexto

A plataforma mobile deve servir como base reutilizável para diferentes produtos, com foco em:

- alta produtividade de desenvolvimento;
- familiaridade para desenvolvedores com experiência em React Web;
- uso intenso de IA durante o desenvolvimento;
- consistência de UI;
- separação clara de responsabilidades;
- reaproveitamento de lógica entre web e mobile quando fizer sentido;
- baixo acoplamento com serviços externos;
- suporte a múltiplos ambientes;
- observabilidade desde o início;
- evolução futura sem necessidade de reescrever a aplicação.

A diretriz principal é construir uma plataforma mobile reutilizável, e não apenas um app isolado.

## Decisão

### Stack principal

A plataforma adotará:

- React Native
- Expo
- Expo Router
- TypeScript
- NativeWind
- React Native Reusables como referência/base de componentes
- TanStack Query para estado de servidor
- Jotai para estado global da aplicação
- `useState`/`useReducer` para estado local
- React Hook Form para formulários
- Zod para validação e schemas
- Expo SecureStore para armazenamento seguro no dispositivo
- Sentry para observabilidade, erros e performance
- PostHog como opção preferencial para analytics e feature flags

## Arquitetura de aplicação

A separação principal seguirá o fluxo:

```text
Screen
  ↓
Hooks / Controllers
  ↓
Services / Use Cases
  ↓
API Client / Infrastructure
  ↓
Backend
```

### Regras

- Screens não devem conter regra de negócio relevante.
- Componentes visuais não devem acessar diretamente a API.
- Hooks coordenam estado e comportamento da interface.
- Services encapsulam chamadas, regras e integrações.
- O acesso ao backend deve passar por uma camada de API client.
- Estado remoto deve ser tratado prioritariamente com TanStack Query.
- Jotai deve ser reservado para estado global/client-side que realmente precise ser compartilhado.
- Estado puramente local permanece no componente.

## Design System

Será criado um Design System próprio para mobile.

Componentes-base esperados incluem, entre outros:

- Button
- Input
- Text
- Card
- Badge
- Avatar
- Modal
- Sheet
- ListItem
- IconButton
- FormField
- EmptyState
- LoadingState
- ErrorState

O Design System deverá utilizar variantes inspiradas no padrão já utilizado no projeto web com Tailwind Variants.

Exemplo conceitual:

```tsx
<Button variant="primary" size="md" />
<Button variant="ghost" size="sm" />
```

A implementação poderá utilizar NativeWind internamente, mas consumidores dos componentes devem preferir a API semântica do Design System.

## NativeWind e tradução Web → Mobile

NativeWind será usado para preservar um modelo mental próximo ao Tailwind CSS utilizado na web.

A Skill do OpenCode deverá conhecer e aplicar traduções conceituais entre React Web e React Native.

Mapeamentos iniciais:

| Web / HTML | React Native |
|---|---|
| `div` | `View` |
| `section` | `View` |
| `main` | `View` |
| `header` | `View` |
| `footer` | `View` |
| `span` | `Text` |
| `p` | `Text` |
| `h1`–`h6` | `Text` com variante tipográfica |
| `button` | `Pressable` ou componente `Button` |
| `a` | `Link` do Expo Router ou `Pressable` |
| `img` | `Image` |
| `input` | `TextInput` ou componente `Input` |
| `textarea` | `TextInput multiline` |
| `ul` / `ol` | `View` ou lista virtualizada |
| `li` | `View` / `Text` |
| `onClick` | `onPress` |
| `window.location` | Expo Router |
| React Router | Expo Router |
| `localStorage` | AsyncStorage ou SecureStore, conforme o dado |
| CSS overflow scroll | `ScrollView`, `FlatList` ou `FlashList` |

A conversão não deve ser puramente sintática. A Skill deverá considerar diferenças de UX, navegação, teclado, gestures, safe areas, performance de listas e comportamento nativo.

## Diretriz para uso de IA

A IA deve trabalhar dentro de limites arquiteturais explícitos.

Regras:

1. Preferir componentes existentes do Design System.
2. Não criar novos componentes genéricos sem necessidade real.
3. Não duplicar primitives já existentes.
4. Não espalhar classes NativeWind repetidas quando houver abstração adequada.
5. Não colocar regra de negócio em Screen.
6. Não acessar diretamente API em componentes visuais.
7. Ao converter código web, traduzir a intenção da interface para padrões nativos, e não apenas substituir tags.
8. Preservar variantes e contratos públicos dos componentes quando isso reduzir retrabalho.
9. Sugerir criação de novos componentes do Design System apenas quando existir reutilização clara.
10. Tratar a ADR como fonte de verdade para decisões arquiteturais.

## Estado

### Estado de servidor

TanStack Query será utilizado para:

- queries;
- mutations;
- cache;
- invalidação;
- refetch;
- optimistic updates;
- tratamento de loading/error;
- sincronização com backend.

### Estado global

Jotai será utilizado para estado compartilhado da aplicação que não seja simplesmente cache de servidor.

Os átomos devem ser organizados por domínio ou feature, evitando um arquivo global monolítico.

### Estado local

`useState` e `useReducer` continuam sendo a primeira opção para estado restrito ao componente ou pequena árvore local.

## Autenticação

A aplicação utilizará:

- access token de curta duração;
- refresh token de maior duração;
- rotação de refresh token;
- sessões controladas no backend.

### Fluxo

1. Usuário autentica.
2. Backend devolve access token e refresh token.
3. O refresh token é armazenado com Expo SecureStore.
4. O access token pode ser mantido em memória e renovado silenciosamente quando necessário.
5. Ao expirar o access token, o app chama o endpoint de refresh.
6. O endpoint de refresh valida o refresh token sem exigir access token válido.
7. O backend emite novo access token e, preferencialmente, novo refresh token.
8. O refresh token anterior é invalidado conforme a política de rotação.
9. Logout ou revogação devem invalidar a sessão no servidor.

Segredos de backend nunca devem ser embarcados no aplicativo.

## Ambientes

Serão mantidos três ambientes principais:

### Development

Uso local por desenvolvedores.

Características:

- API de desenvolvimento;
- variáveis próprias;
- logs mais verbosos;
- builds de desenvolvimento;
- possibilidade de ferramentas adicionais de debug.

### Preview

Ambiente destinado a QA, produto e validação pré-produção.

Características:

- aplicação instalável separadamente;
- backend isolado;
- banco isolado;
- analytics isolado;
- Sentry isolado por ambiente;
- distribuição via TestFlight, Play Internal Testing ou mecanismo equivalente;
- Bundle Identifier / Application ID distinto quando necessário.

A quebra de preview não deve afetar produção.

### Production

Ambiente público.

Características:

- backend de produção;
- banco de produção;
- configurações e observabilidade de produção;
- publicação nas lojas.

## Configuração e variáveis de ambiente

Expo/EAS será utilizado para gerenciar perfis de build e configuração por ambiente.

Variáveis embarcadas no app devem ser tratadas como públicas.

Exemplos aceitáveis:

- API base URL;
- identificadores públicos;
- nomes de ambiente;
- chaves explicitamente públicas de SDKs.

Nunca devem ser embarcados:

- chaves privadas;
- segredos de API;
- credenciais de banco;
- tokens administrativos;
- secrets de assinatura;
- credenciais de serviços internos.

Segredos verdadeiros pertencem ao backend ou a um sistema de secrets management.

## Build e distribuição

O fluxo será baseado em Expo Application Services (EAS).

Objetivos:

- build de Android e iOS sem depender do fluxo manual cotidiano de Xcode/Android Studio;
- perfis separados por ambiente;
- distribuição interna para preview;
- suporte à publicação nas lojas;
- possibilidade de OTA updates dentro das regras permitidas pela plataforma.

## Observabilidade

Sentry fará parte do template base.

Deve capturar:

- exceções JavaScript;
- crashes nativos;
- contexto de release;
- ambiente;
- performance;
- breadcrumbs;
- falhas relevantes de rede;
- contexto suficiente para depuração sem expor dados sensíveis.

Integrações com TanStack Query podem ser utilizadas para melhorar o diagnóstico de erros de API.

## Analytics e Feature Flags

O Expo não será tratado como plataforma de feature flags, analytics ou vault.

Essas responsabilidades serão delegadas a ferramentas especializadas.

Preferência inicial:

- PostHog para analytics e feature flags;
- Sentry para erros e performance.

LaunchDarkly, Flagsmith ou outras soluções poderão ser consideradas caso exista necessidade futura mais avançada.

## Chat e IA

Como o primeiro caso de uso relevante envolve chat com IA, a arquitetura deve considerar desde cedo:

- streaming de respostas;
- cancelamento de requests;
- retry;
- persistência de conversas;
- paginação;
- listas performáticas;
- estado de envio;
- mensagens otimistas;
- tratamento de falha por mensagem;
- anexos;
- teclado;
- safe area;
- deep links;
- push notifications.

A camada de UI não deve conhecer detalhes do modelo de IA utilizado.

O backend deve abstrair provedores e modelos sempre que possível.

## Listas e performance

Para chats e listas extensas, considerar FlashList ou solução equivalente quando houver benefício real.

Evitar renderização ingênua de grandes históricos de mensagens.

## Compartilhamento com Web

Não será adotada a estratégia de transformar o aplicativo em uma WebView genérica.

O compartilhamento preferido será de:

- tipos;
- schemas;
- clients;
- validações;
- regras de negócio;
- utilitários;
- contratos de API;
- eventualmente tokens de Design System.

A UI pode divergir entre web e mobile quando isso produzir uma experiência melhor.

Um monorepo poderá ser utilizado para viabilizar esse compartilhamento.

## Estrutura conceitual do monorepo

Exemplo:

```text
apps/
  web/
  mobile/

packages/
  api-client/
  schemas/
  domain/
  design-tokens/
  config/
  utils/

docs/
  adr/
  architecture/
  mobile-playbook/
  ai-skills/
```

A estrutura definitiva poderá evoluir em ADRs futuras.

## Skill do OpenCode

Será criada uma Skill específica para auxiliar na tradução de padrões web para React Native/Expo.

Responsabilidades esperadas:

- interpretar componentes React Web;
- identificar intenção visual e comportamental;
- converter padrões HTML para primitives React Native adequadas;
- trocar eventos web por eventos nativos;
- adaptar navegação para Expo Router;
- aplicar NativeWind;
- reutilizar o Design System;
- preservar variants;
- apontar incompatibilidades;
- alertar sobre comportamentos diferentes entre web e mobile;
- orientar escolhas de layout, keyboard handling, gestures, listas e safe areas;
- evitar geração mecânica de código de baixa qualidade.

A Skill deverá funcionar também como uma referência rápida para o desenvolvedor entender equivalências entre os dois ecossistemas.

## Consequências positivas

- Alta familiaridade para desenvolvedores React.
- Menor curva de aprendizado.
- Uso consistente de primitives e componentes.
- Melhor integração com agentes de IA.
- Arquitetura previsível.
- Menor duplicação.
- Facilidade para criar novos produtos a partir da mesma base.
- Melhor isolamento entre ambientes.
- Observabilidade incorporada desde o início.
- Possibilidade de evolução gradual para código nativo quando necessário.

## Trade-offs

- Nem todo código web será compartilhável com mobile.
- NativeWind não torna React Native idêntico ao browser.
- Abstrações excessivas no Design System podem reduzir flexibilidade.
- É necessário controlar para que IA não gere arquitetura paralela.
- Expo reduz bastante a necessidade de código nativo, mas não elimina todos os casos.
- Preview e produção exigem disciplina de configuração.
- Ferramentas de analytics, observabilidade e feature flags aumentam o número de integrações externas.

## Princípios

1. Construir uma plataforma, não apenas um app.
2. Mobile não é uma WebView.
3. Compartilhar lógica quando fizer sentido, não por obrigação.
4. Preferir componentes semânticos do Design System.
5. Estado de servidor não deve ser confundido com estado global.
6. Screens devem permanecer finas.
7. Segredos não pertencem ao aplicativo.
8. Preview e produção devem ser isolados.
9. Observabilidade começa no primeiro dia.
10. IA acelera execução, mas não redefine a arquitetura silenciosamente.
11. Decisões arquiteturais relevantes devem ser registradas em novas ADRs.

## Próximas ADRs sugeridas

- ADR-0002 — Estrutura definitiva do monorepo
- ADR-0003 — Estratégia de autenticação e sessão
- ADR-0004 — Design System Mobile
- ADR-0005 — Estratégia de ambientes e EAS
- ADR-0006 — Arquitetura do chat e streaming
- ADR-0007 — Observabilidade e analytics
- ADR-0008 — Convenções para agentes e Skill do OpenCode
- ADR-0009 — Estrutura modular da aplicação mobile
