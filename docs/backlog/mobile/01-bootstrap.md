<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 1 — Bootstrap da aplicação mobile -->

> ADRs relacionadas: ADR-0001. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 1 — Bootstrap da aplicação mobile

## MOB-001 — Criar aplicação React Native com Expo

- [ ] Inicializar aplicação React Native utilizando Expo.
- [ ] Validar execução local em iOS e Android.
- [ ] Definir versão mínima suportada de Node.js.
- [ ] Definir package manager padrão do projeto.
- [ ] Adicionar scripts básicos de desenvolvimento.

**Critério de aceite:** aplicação executa localmente em iOS e Android.

## MOB-002 — Configurar TypeScript

- [ ] Habilitar modo `strict`.
- [ ] Configurar aliases de importação.
- [ ] Definir convenções de tipagem.
- [ ] Garantir typecheck via script.

**Critério de aceite:** `typecheck` executa sem erros.

## MOB-003 — Configurar Expo Router

- [ ] Instalar e configurar Expo Router.
- [ ] Criar estrutura inicial de rotas.
- [ ] Configurar root layout.
- [ ] Criar rota inicial.
- [ ] Criar estrutura preparada para rotas públicas e autenticadas.
- [ ] Garantir que arquivos de roteamento permaneçam finos e deleguem a implementação das telas aos módulos.

**Critério de aceite:** navegação básica funciona utilizando Expo Router e sem concentrar regra de negócio nos arquivos de rota.

## MOB-004 — Configurar NativeWind

- [ ] Instalar NativeWind.
- [ ] Configurar Tailwind/NativeWind.
- [ ] Configurar integração com TypeScript.
- [ ] Validar classes em componentes React Native.

**Critério de aceite:** componentes conseguem utilizar NativeWind corretamente em iOS e Android.

---
