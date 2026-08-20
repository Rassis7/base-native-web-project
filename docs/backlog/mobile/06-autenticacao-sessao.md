<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 6 — Autenticação e sessão -->

> ADRs relacionadas: ADR-0003. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 6 — Autenticação e sessão

## MOB-037 — Configurar Expo SecureStore

- [x] Criar wrapper de armazenamento seguro.
- [x] Implementar leitura.
- [x] Implementar escrita.
- [x] Implementar remoção.

## MOB-038 — Implementar armazenamento do refresh token

- [x] Persistir refresh token somente em SecureStore.
- [x] Remover token em logout/revogação.
- [x] Não expor refresh token a componentes visuais.

## MOB-039 — Implementar gerenciamento do access token em memória

- [x] Criar session manager.
- [x] Evitar persistência desnecessária do access token.
- [x] Integrar com API client.

## MOB-040 — Implementar fluxo de login

No módulo `auth`:

- [x] Autenticar usuário.
- [x] Receber access token.
- [x] Receber refresh token.
- [x] Persistir refresh token.
- [x] Inicializar sessão.
- [x] Separar Screen, hook/controller e service.

## MOB-041 — Implementar refresh automático de sessão

- [x] Detectar access token expirado.
- [x] Chamar endpoint de refresh.
- [x] Atualizar access token.
- [x] Atualizar refresh token rotacionado.
- [x] Reexecutar request original quando aplicável.

## MOB-042 — Tratar concorrência durante refresh

- [x] Evitar múltiplos refreshes simultâneos.
- [x] Enfileirar requests enquanto a sessão é renovada.
- [x] Tratar falha definitiva do refresh.

## MOB-043 — Implementar logout

- [x] Revogar sessão no backend.
- [x] Limpar SecureStore.
- [x] Limpar estado em memória.
- [x] Limpar caches sensíveis.
- [x] Resetar analytics quando aplicável.
- [x] Redirecionar para autenticação.

## MOB-044 — Implementar bootstrap/restauração de sessão

- [x] Verificar refresh token ao iniciar app.
- [x] Restaurar sessão quando válida.
- [x] Tratar sessão inválida.
- [x] Direcionar usuário corretamente.

> Detalhamento definitivo deve ser consolidado na **ADR-0003 — Estratégia de autenticação e sessão**.

---
