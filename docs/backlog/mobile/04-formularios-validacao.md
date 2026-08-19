<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 4 — Formulários e validação -->

> ADRs relacionadas: ADR-0001. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 4 — Formulários e validação

## MOB-029 — Configurar React Hook Form

- [x] Instalar dependências.
- [x] Criar padrão de formulários.
- [x] Integrar com Design System.
- [x] Definir convenções para formulários dentro dos módulos.

## MOB-030 — Configurar Zod

- [x] Criar estratégia para schemas.
- [x] Manter schemas de domínio dentro dos respectivos módulos.
- [x] Manter schemas compartilhados em `shared/schemas` somente quando houver reutilização real.
- [x] Integrar Zod com React Hook Form.
- [x] Definir estratégia de mensagens de validação.

## MOB-031 — Criar formulário de referência

Criar exemplo contendo:

- [x] Input;
- [x] validação;
- [x] erro;
- [x] submit;
- [x] loading;
- [x] tratamento de erro da API.

**Critério de aceite:** formulário de referência segue a arquitetura modular e utiliza Design System. ✔

---

## Convenções estabelecidas

### Dependências

- `react-hook-form` (^7), `zod` (v4) e `@hookform/resolvers` (v5) instalados em `apps/mobile`.
- Import do resolver: `import { zodResolver } from '@hookform/resolvers/zod';` (compatível com Zod v4).

### Camada compartilhada (`shared`)

- `shared/hooks/useZodForm.ts` — hook de fábrica que combina `useForm` + `zodResolver`, inferindo os tipos de `z.input`/`z.output` a partir do schema. Restringe o generic a `z.ZodType<unknown, FieldValues>` para que a entrada resolva para `FieldValues` quando não concretizada.
- `shared/components/form/Form.tsx` — contêiner que injeta `FormProvider` e renderiza um `View` (`gap-4` por padrão). Toda tela de formulário usa `<Form form={...}>` ao invés de chamar `FormProvider` manualmente.
- `shared/components/form/ControlledTextField.tsx` — adaptador reutilizável que compõe `Controller` + `FormField` + `Input`. Mapeia `fieldState.error?.message` → `FormField.error` e `Boolean(error)` → `Input.error`.
- Regra de fronteira: componentes do **Design System** (`Input`, `FormField`, `Button`) permanecem agnósticos a RHF/Zod. O acoplamento com a lib fica em `shared/components/form`.

### Schemas e módulos

- Schemas de domínio vivem dentro do próprio módulo: `modules/auth/schemas/loginSchema.ts`.
- `shared/schemas` só recebe schemas com reutilização real entre módulos.
- Mensagens de validação são definidas inline no schema (ex.: `z.string().min(1, 'Informe seu e-mail')`), em pt-BR.
- Tipo derivado do schema: `export type LoginFormValues = z.infer<typeof loginSchema>;`.

### Fluxo do formulário (referência)

1. Hook do módulo (`useLoginForm`) instancia o form via `useZodForm(schema, { defaultValues })` e orquestra o submit.
2. `useLoginForm` delega a chamada de API para `useLogin` (que usa `AuthService`), capturando erros e convertendo em `form.setError('root.server', { message })`.
3. A tela (`LoginScreen`) é fina: renderiza `<Form>`, `ControlledTextField` e `Button`, lendo `form.formState.errors.root?.server?.message` para o erro de API e `isSubmitting` para o loading.
