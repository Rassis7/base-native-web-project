<!-- Fonte: backlog-adr-0001-plataforma-mobile.md | Épico 6 — Autenticação e sessão -->

> ADRs relacionadas: ADR-0003. Consulte também a [ADR-0001 canônica](../../adrs/ADR-0001-arquitetura-base-plataforma-mobile.md).

# Épico 6 — Autenticação e sessão

## MOB-037 — Configurar Expo SecureStore

- [ ] Criar wrapper de armazenamento seguro.
- [ ] Implementar leitura.
- [ ] Implementar escrita.
- [ ] Implementar remoção.

## MOB-038 — Implementar armazenamento do refresh token

- [ ] Persistir refresh token somente em SecureStore.
- [ ] Remover token em logout/revogação.
- [ ] Não expor refresh token a componentes visuais.

## MOB-039 — Implementar gerenciamento do access token em memória

- [ ] Criar session manager.
- [ ] Evitar persistência desnecessária do access token.
- [ ] Integrar com API client.

## MOB-040 — Implementar fluxo de login

No módulo `auth`:

- [ ] Autenticar usuário.
- [ ] Receber access token.
- [ ] Receber refresh token.
- [ ] Persistir refresh token.
- [ ] Inicializar sessão.
- [ ] Separar Screen, hook/controller e service.

## MOB-041 — Implementar refresh automático de sessão

- [ ] Detectar access token expirado.
- [ ] Chamar endpoint de refresh.
- [ ] Atualizar access token.
- [ ] Atualizar refresh token rotacionado.
- [ ] Reexecutar request original quando aplicável.

## MOB-042 — Tratar concorrência durante refresh

- [ ] Evitar múltiplos refreshes simultâneos.
- [ ] Enfileirar requests enquanto a sessão é renovada.
- [ ] Tratar falha definitiva do refresh.

## MOB-043 — Implementar logout

- [ ] Revogar sessão no backend.
- [ ] Limpar SecureStore.
- [ ] Limpar estado em memória.
- [ ] Limpar caches sensíveis.
- [ ] Resetar analytics quando aplicável.
- [ ] Redirecionar para autenticação.

## MOB-044 — Implementar bootstrap/restauração de sessão

- [ ] Verificar refresh token ao iniciar app.
- [ ] Restaurar sessão quando válida.
- [ ] Tratar sessão inválida.
- [ ] Direcionar usuário corretamente.

> Detalhamento definitivo deve ser consolidado na **ADR-0003 — Estratégia de autenticação e sessão**.

---
