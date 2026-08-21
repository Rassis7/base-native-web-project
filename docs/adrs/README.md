# ADRs — Architectural Decision Records

> Documento de apoio ao épico 19 (MOB-150). Índice das decisões arquiteturais da
> plataforma mobile e convenção de nomeação/versionamento das ADRs.
>
> **Fonte de verdade arquitetural:** ADR-0001. As demais ADRs detalham decisões
> complementares; a arquitetura modular consolidada vive em
> [`docs/architecture/mobile-playbook.md`](../architecture/mobile-playbook.md).

## Naming convention

Cada ADR é um arquivo Markdown dentro de `docs/adrs/` seguindo o padrão:

```text
ADR-<NNNN>-<slug>.md
```

Regras:

- `<NNNN>` é o **número sequencial** zero-padded (4 dígitos). A próxima ADR usa o
  maior número existente + 1 (atualmente `ADR-0013`, logo a próxima é `ADR-0014`).
- `<slug>` é **minúsculo, sem acentos, com hífens** entre palavras e ≤ 50 caracteres.
  Ex.: `ADR-0001-arquitetura-base-plataforma-mobile.md`.
- **Status:** toda ADR declara `Status` no cabeçalho — `Proposta` ou `Aceita`.
  Decisões ainda não aceitas devem ser tratadas com cautela pela Skill/agentes.
- **Data:** a ADR registra `Data` de criação e, quando revisada por um épico, uma
  linha `Atualizada: <data> (<épico>)`.
- Cada ADR referencia via link: (1) a **ADR-0001 canônica** e (2) o **épico do
  backlog** que a originou.

### Cabeçalho padrão

```markdown
# ADR-<NNNN> — <Título da decisão>

- **Status:** Proposta | Aceita
- **Data:** <YYYY-MM-DD>
- **Relacionada:** [ADR-0001 — Arquitetura Base da Plataforma Mobile](ADR-0001-arquitetura-base-plataforma-mobile.md)
- **Backlog:** [Épico <N> — <Nome>](../backlog/mobile/<arquivo>.md)
```

### Estrutura da seção

ADO padrão MADR, mantendo as seções:

`Contexto` → `Decisão` → `Alternativas consideradas` → `Consequências`, seguidas
de seções específicas quando aplicável (`Questões para aceitação`, `Questões
resolvidas`, `Pendências`).

## Índice de ADRs

| ADR | Decisão | Status |
|---|---|---|
| [ADR-0001](ADR-0001-arquitetura-base-plataforma-mobile.md) | Arquitetura base da plataforma mobile | Aceita |
| [ADR-0002](ADR-0002-estrutura-definitiva-monorepo.md) | Estrutura definitiva do monorepo | Proposta |
| [ADR-0003](ADR-0003-estrategia-autenticacao-sessao.md) | Estratégia de autenticação e sessão | Aceita |
| [ADR-0004](ADR-0004-design-system-mobile.md) | Design System Mobile | Proposta |
| [ADR-0005](ADR-0005-estrategia-ambientes-e-eas.md) | Estratégia de ambientes e EAS | Aceita |
| [ADR-0006](ADR-0006-arquitetura-chat-streaming.md) | Arquitetura do chat e streaming | Proposta |
| [ADR-0007](ADR-0007-observabilidade-e-analytics.md) | Observabilidade e analytics | Aceita |
| [ADR-0008](ADR-0008-convencoes-agentes-skill-opencode.md) | Convenções para agentes e Skill do OpenCode | Proposta |
| [ADR-0009](ADR-0009-estrutura-modular-aplicacao-mobile.md) | Estrutura modular da aplicação mobile | — |
| [ADR-0010](ADR-0010-navegacao-experiencia-nativa.md) | Navegação e experiência nativa | — |
| [ADR-0011](ADR-0011-listas-performance.md) | Listas e performance | — |
| [ADR-0012](ADR-0012-seguranca-secrets.md) | Segurança e secrets | — |
| [ADR-0013](ADR-0013-qualidade-developer-experience.md) | Qualidade e Developer Experience | — |

> Nota: ADR-0009 (Estrutura modular da aplicação mobile), ADR-0010, ADR-0011,
> ADR-0012 e ADR-0013 são detalhadas nos documentos de
> [`docs/architecture/`](../architecture/), que consolidam a orientação prática
> por épico.

## Como propor uma nova ADR

1. Incremente o número (atual `0013` → nova `0014`).
2. Copie o cabeçalho padrão e preencha `Contexto` / `Decisão` / `Alternativas` /
   `Consequências`.
3. Relacione a ADR-0001 e o épico de origem.
4. Mantenha `Status: Proposta` até aceitação em revisão.
5. Atualize este índice.
