<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 3 — Design System Mobile -->

> ADRs relacionadas: ADR-0004. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 3 — Design System Mobile

## MOB-011 — Criar estrutura do Design System

- [x] Criar `src/shared/design-system`.
- [x] Definir exports públicos.
- [x] Separar primitives de componentes compostos quando necessário.
- [x] Impedir dependência de módulos/domínios.
- [x] Definir convenção de composição e extensão.

## MOB-012 — Definir tokens de Design System

Criar tokens para:

- [x] cores;
- [x] espaçamento;
- [x] tipografia;
- [x] radius;
- [x] shadows/elevation;
- [x] tamanhos;
- [x] estados semânticos.

## MOB-013 — Implementar sistema de variants

- [x] Adotar abordagem inspirada em Tailwind Variants.
- [x] Criar padrão para `variant`.
- [x] Criar padrão para `size`.
- [x] Permitir extensão controlada de estilos.
- [x] Manter contratos semânticos independentes da implementação interna.

## MOB-014 — Implementar componente Text

- [x] body;
- [x] caption;
- [x] label;
- [x] heading variants;
- [x] pesos tipográficos.

## MOB-015 — Implementar componente Button

- [x] primary;
- [x] secondary;
- [x] ghost;
- [x] destructive;
- [x] tamanhos;
- [x] disabled;
- [x] loading.

## MOB-016 — Implementar componente Input

- [x] label;
- [x] placeholder;
- [x] error;
- [x] disabled;
- [x] focus;
- [x] integração futura com FormField.

## MOB-017 — Implementar Card

- [x] Criar componente base.
- [x] Definir variantes necessárias.
- [x] Garantir composição sem acoplamento a domínio.

## MOB-018 — Implementar Badge

- [x] Criar componente base.
- [x] Definir variantes semânticas.

## MOB-019 — Implementar Avatar

- [x] Criar suporte a imagem.
- [x] Criar fallback.
- [x] Definir tamanhos.

## MOB-020 — Implementar Modal

- [x] Criar API semântica.
- [x] Tratar backdrop.
- [x] Tratar fechamento.
- [x] Considerar teclado e safe area.

## MOB-021 — Implementar Sheet

- [x] Criar API semântica.
- [x] Considerar gestures.
- [x] Considerar safe area.
- [x] Definir comportamento de fechamento.

## MOB-022 — Implementar ListItem

- [x] Criar estrutura reutilizável.
- [x] Suportar conteúdo principal e secundário.
- [x] Suportar ações quando necessário.

## MOB-023 — Implementar IconButton

- [x] Criar tamanhos.
- [x] Criar variantes.
- [x] Garantir área de toque adequada.

## MOB-024 — Implementar FormField

- [x] Integrar label.
- [x] Integrar mensagem de erro.
- [x] Integrar descrição auxiliar.
- [x] Preparar integração com React Hook Form.

## MOB-025 — Implementar EmptyState

- [x] Suportar título.
- [x] Suportar descrição.
- [x] Suportar ação opcional.

## MOB-026 — Implementar LoadingState

- [x] Criar estado padrão de carregamento.
- [x] Permitir uso em diferentes módulos.

## MOB-027 — Implementar ErrorState

- [x] Criar mensagem padrão.
- [x] Permitir retry.
- [x] Permitir customização contextual.

## MOB-028 — Avaliar React Native Reusables como base

- [x] Identificar primitives aproveitáveis.
- [x] Identificar componentes que devem ser implementados internamente.
- [x] Evitar exposição direta desnecessária da biblioteca ao restante da aplicação.
- [x] Documentar componentes adotados.

> **Resultado da avaliação (MOB-028):** React Native Reusables foi avaliado como
> referência de padrão (estilo shadcn) e **não** foi instalado como dependência.
> Os componentes foram implementados internamente em `src/shared/design-system`
> com NativeWind + `tailwind-variants`, encapsulando a implementação. Padrões
> aproveitados como referência: `buttonVariants` (cva), `Card` composto, `Badge`,
> `Avatar`, `Sheet` (radix-dialog) e `Input` com sub-componentes via
> `Object.assign`. Nenhuma biblioteca de UI é exposta ao restante da aplicação:
> consumidores usam apenas `@/shared/design-system`.

---
