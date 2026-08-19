<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 2 — Estrutura arquitetural modular -->

> ADRs relacionadas: ADR-0001 e [ADR-0009 — Estrutura modular da aplicação mobile](../../adrs/ADR-0009-estrutura-modular-aplicacao-mobile.md). Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 2 — Estrutura arquitetural modular

## MOB-005 — Criar estrutura modular da aplicação

A aplicação deve ser organizada prioritariamente por **módulos de domínio/feature**, e não por diretórios técnicos globais.

Cada módulo representa uma responsabilidade funcional coesa e normalmente será guiado por uma ou mais telas relacionadas.

Exemplos:

- `auth`: login, recuperação de senha e redefinição de senha;
- `user`: perfil, edição de dados e preferências;
- `chat`: conversas, chat e detalhes de conversa;
- `settings`: configurações da aplicação.

Estrutura conceitual:

```text
src/
  modules/
    auth/
      screens/
        LoginScreen/
          index.tsx
          LoginScreen.tsx
          components/
        ForgotPasswordScreen/
          index.tsx
          ForgotPasswordScreen.tsx
          components/
        ResetPasswordScreen/
          index.tsx
          ResetPasswordScreen.tsx
          components/

      components/
      hooks/
      services/
      schemas/
      state/
      types/
      utils/

    user/
      screens/
      components/
      hooks/
      services/
      schemas/
      state/
      types/
      utils/

    chat/
      screens/
      components/
      hooks/
      services/
      schemas/
      state/
      types/
      utils/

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

Nem todas as pastas devem existir obrigatoriamente em todos os módulos. Elas devem ser criadas conforme necessidade real.

Um módulo simples pode começar como:

```text
modules/
  user/
    screens/
      ProfileScreen/
        index.tsx
```

e evoluir conforme novas responsabilidades forem adicionadas.

### Organização das telas

A unidade principal é o módulo, e não necessariamente uma única tela.

```text
1 módulo = 1 domínio/feature coeso
1 módulo = 1..N telas relacionadas
```

Exemplo:

```text
modules/
  auth/
    screens/
      LoginScreen/
      ForgotPasswordScreen/
      ResetPasswordScreen/
```

### Componentes específicos de uma tela

Componentes utilizados exclusivamente por uma tela devem permanecer próximos dela:

```text
modules/
  auth/
    screens/
      LoginScreen/
        LoginScreen.tsx
        index.tsx
        components/
          LoginForm.tsx
          SocialLoginButtons.tsx
          LoginHeader.tsx
```

### Componentes compartilhados dentro do módulo

Quando um componente é utilizado por várias telas do mesmo módulo, ele deve subir para `components` do próprio módulo:

```text
modules/
  auth/
    components/
      AuthHeader.tsx
      AuthFooter.tsx

    screens/
      LoginScreen/
      ForgotPasswordScreen/
      ResetPasswordScreen/
```

O componente continua pertencendo ao domínio de autenticação e não deve ser movido para `shared`.

### Regra para exportar arquivos

Cada pasta que conterá um ou mais arquivos exportado com `export` devem seguir as regras:

- Nunca exportar com default sempre named exports, ex:

```jsx
// ❌ Errado
export default MyComponent = () => {};

// ✅ Certo
export const MyComponent = () => {};
```

- Toda pasta que possuir um arquivo exportado, deve exportar por meio de `index.ts`

```jsx
// ❌ Errado
// components/index.tsx
export const MyComponent = () => {};

// ✅ Certo
// components/MyComponent.tsx
export const MyComponent = () => {};

// components/index.ts
export { MyComponent } from "./MyComponent";
```

### Regra de separação de responsabilidade dos componentes

Nunca tenha mais de um componente por arquivo, cada arquivo deve ser responsável exclusivamente do seu proprio componente, ex:

```jsx
// ❌ Errado
// components/Form.tsx

const Label = () => {};
const Input = () => {};

export const Form = () => {
  return (
    <>
      <Label>[...]</Label>
      <Input>[...]</Input>
    </>
  );
};

// ✅ Certo
// components/Form.tsx
import { Label } from "./Label"; // --> Componente criado em components/Label.tsx
import { Input } from "./Input"; // --> Componente criado em components/Input.tsx
export const Form = () => {
  return (
    <>
      <Label>[...]</Label>
      <Input>[...]</Input>
    </>
  );
};
```

### Regra para `shared`

`shared` será reservado para recursos verdadeiramente reutilizáveis entre diferentes módulos ou para infraestrutura transversal da aplicação.

O Design System pertence a `shared` porque atende todos os módulos.

Um recurso não deve começar em `shared` apenas porque pode ser reutilizado futuramente.

Preferir manter o código dentro do módulo até existir reutilização concreta ou responsabilidade claramente transversal.

### Dependências

A direção preferencial de dependência será:

```text
modules
   ↓
shared
```

`shared` não deve depender de módulos específicos.

Módulos também devem evitar acessar detalhes internos de outros módulos.

- [ ] Criar `src/modules`.
- [ ] Criar `src/shared`.
- [ ] Definir módulos como unidade principal de organização.
- [ ] Permitir uma ou várias telas relacionadas dentro de cada módulo.
- [ ] Criar `screens` dentro dos módulos.
- [ ] Manter componentes exclusivos próximos à tela.
- [ ] Manter componentes compartilhados apenas dentro do mesmo domínio em `module/components`.
- [ ] Manter hooks específicos dentro do módulo.
- [ ] Manter services/use cases específicos dentro do módulo.
- [ ] Manter schemas específicos dentro do módulo.
- [ ] Manter estado específico dentro do módulo.
- [ ] Manter types e utils específicos dentro do módulo.
- [ ] Criar `shared/design-system`.
- [ ] Reservar `shared` para recursos transversais ou reutilizados entre módulos.
- [ ] Evitar abstrações prematuras em `shared`.
- [ ] Garantir que `shared` não dependa de módulos.
- [ ] Documentar a direção de dependência `modules → shared`.
- [ ] Criar pelo menos um módulo de referência.

**Critério de aceite:** a aplicação possui estrutura modular funcional, com domínio, telas e responsabilidades relacionadas co-localizados.

## MOB-006 — Implementar fluxo arquitetural padrão dentro dos módulos

Formalizar o fluxo:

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

Esse fluxo deve ocorrer dentro do contexto de cada módulo.

Exemplo:

```text
modules/auth/

LoginScreen
    ↓
useLogin
    ↓
AuthService / LoginUseCase
    ↓
shared/api
    ↓
Backend
```

- [ ] Criar uma feature funcional utilizando todas as camadas.
- [ ] Documentar responsabilidade de cada camada.
- [ ] Garantir que infraestrutura transversal permaneça em `shared`.
- [ ] Garantir que regras específicas permaneçam no módulo.

**Critério de aceite:** existe implementação de referência seguindo organização modular e separação de responsabilidades.

## MOB-007 — Criar convenções para Screens

- [ ] Screens devem permanecer dentro de seus respectivos módulos.
- [ ] Screens não devem conter regra de negócio relevante.
- [ ] Screens devem consumir hooks/controllers do módulo.
- [ ] Definir padrão para loading, error e empty states.
- [ ] Componentes exclusivos de uma Screen devem permanecer próximos dela.
- [ ] Uma Screen não deve acessar diretamente a API.

## MOB-008 — Criar convenções para Hooks/Controllers

- [ ] Hooks específicos devem permanecer dentro do módulo.
- [ ] Hooks compartilhados entre módulos devem ficar em `shared/hooks`.
- [ ] Definir responsabilidade dos hooks de feature.
- [ ] Separar coordenação da UI de regras de domínio.
- [ ] Definir naming convention.

## MOB-009 — Criar convenções para Services / Use Cases

- [ ] Services específicos devem permanecer dentro do módulo.
- [ ] Definir contratos e responsabilidades.
- [ ] Definir acesso à infraestrutura compartilhada.
- [ ] Impedir dependência de componentes React.
- [ ] Evitar services globais quando a responsabilidade pertencer a um domínio.

## MOB-010 — Criar camada central de API Client

- [ ] Criar API client em `shared/api`.
- [ ] Configurar base URL.
- [ ] Configurar headers.
- [ ] Preparar autenticação.
- [ ] Normalizar erros.
- [ ] Suportar cancelamento de requests.
- [ ] Preparar interceptação e renovação de tokens.
- [ ] Permitir que services dos módulos utilizem o client sem acoplamento ao provider HTTP.

**Critério de aceite:** componentes visuais e Screens não realizam chamadas HTTP diretamente.

---
