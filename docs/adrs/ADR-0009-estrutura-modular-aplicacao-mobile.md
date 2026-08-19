# ADR-0009 — Estrutura modular da aplicação mobile

- **Status:** Proposta
- **Data:** 2026-08-18
- **Relacionada:** [ADR-0001 — Arquitetura Base da Plataforma Mobile](ADR-0001-arquitetura-base-plataforma-mobile.md)
- **Backlog:** [Épico 2 — Estrutura arquitetural modular](../backlog/mobile/02-arquitetura-modular.md)

## Contexto

A ADR-0001 define o fluxo arquitetural da aplicação (`Screen → Hooks → Services → API Client → Backend`), mas não detalha como o código deve ser organizado fisicamente. Sem uma convenção explícita de pastas, existe risco de surgirem diretórios técnicos globais, acoplamento indevido entre módulos e código movido prematuramente para `shared`.

## Decisão proposta

Organizar o código do app mobile por módulos de domínio/feature (`src/modules`), com recursos transversais em `src/shared`, na seguinte forma:

```text
src/
  modules/
    auth/
      screens/
        LoginScreen/
          index.ts
          LoginScreen.tsx
          components/
      components/
      hooks/
      services/
      schemas/
      state/
      types/
      utils/
    user/
    chat/
    settings/
  shared/
    design-system/
    components/
    hooks/
    services/
    api/
    schemas/
    state/
    types/
    utils/
    config/
```

### Regras de organização

- **1 módulo = 1 domínio/feature coeso; 1 módulo = 1..N telas relacionadas.**
- Pastas devem ser criadas conforme necessidade real, evitando diretórios vazios. Um módulo simples pode começar apenas com `screens/<NomeScreen>/index.tsx`.
- Componentes exclusivos de uma tela permanecem em `screens/<NomeScreen>/components/`.
- Componentes usados por várias telas do mesmo módulo sobem para `modules/<dominio>/components/` (nunca para `shared`).
- `shared` é reservado para recursos verdadeiramente transversais ou reutilizados entre módulos. O Design System pertence a `shared`.
- Nada deve ir para `shared` apenas por reutilização futura especulativa.

### Regras de export e arquivos

- Apenas named exports; nunca `export default`.
- Toda pasta que contém arquivos exportados deve reexportá-los via `index.ts`.
- Um componente por arquivo.

### Direção de dependência

```text
modules
   ↓
shared
```

- `shared` não deve depender de módulos.
- Módulos devem evitar acessar detalhes internos de outros módulos.

### Responsabilidades das camadas

| Camada | Responsabilidade | Proibido |
|---|---|---|
| Screen | Renderizar UI e delegar comportamento ao hook | Regra de negócio; chamada direta à API |
| Hooks/Controllers | Coordenar estado e comportamento da interface | Regras de domínio complexas; acesso direto ao fetch |
| Services/Use Cases | Encapsular chamadas, regras e integrações | Importar componentes React |
| API Client | Transporte HTTP, headers, erros, tokens, cancelamento | Conhecer domínios específicos |

## Alternativas consideradas

- organização por diretórios técnicos globais (`src/screens`, `src/components`, `src/hooks`);
- colocar toda infraestrutura compartilhada diretamente na raiz;
- iniciar todo componente genérico em `shared`.

## Consequências

A estrutura modular favorece co-localização de domínio, menor acoplamento e evolução incremental, mas exige disciplina para evitar abstrações prematuras em `shared` e para manter a direção de dependência `modules → shared`.

## Questões para aceitação

- validar a granularidade inicial dos módulos;
- definir convenção de naming para pastas e arquivos;
- confirmar que `shared/api` é a única porta de acesso HTTP.
