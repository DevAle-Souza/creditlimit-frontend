# SuitPay — Gerenciador de Limites de Crédito (Frontend)

Interface web para consulta, atualização e histórico de alterações de limite de crédito de clientes.

O projeto foi desenvolvido com Vue 3 + TypeScript e Vite, usando Pinia para estado global, Axios para HTTP e TanStack Query para cache/estado de dados assíncronos. O layout foi construído com componentes próprios e alguns ícones do `lucide-vue-next`.

---

## Requisitos

- Node.js 18+ (recomendado 20+)
- pnpm 9+
- Backend em execução (porta e CORS compatíveis). Por padrão:
  - Base URL: `http://localhost:8080`
  - Endpoints relevantes:
    - `POST /auth/login`
    - `POST /auth/refresh`
    - `GET  /api/v1/credit-limit/{customerId}`
    - `GET  /api/v1/credit-limit/{customerId}/info`
    - `PUT  /api/v1/credit-limit/{customerId}`
    - `GET  /api/v1/credit-limit/{customerId}/history`
  - CORS liberado para `http://localhost:5173` (ou porta usada no Vite)

> Dica: as credenciais seed usuais são `admin/admin` (CREDIT_LIMIT_ADMIN) e `user/user`.

---

## Como rodar

1) Clone o repositório
```bash
git clone <url-do-repo>
cd creditlimit-frontend
```

2) Instale as dependências
```bash
pnpm install
```

3) Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz (se já não existir) com:
```env
VITE_API_BASE_URL=http://localhost:8080
```
Ajuste a URL conforme a porta/host do seu backend.

4) Inicie o servidor de desenvolvimento
```bash
pnpm dev
```
O Vite sobe por padrão em `http://localhost:5173`. Se a porta estiver ocupada, ele escolhe outra disponível e informa no terminal.

---

## Build e Preview

Gerar build de produção:
```bash
pnpm build
```
Servir a build localmente para inspeção:
```bash
pnpm preview
```

---

## Fluxo de autenticação

- Login: `POST /auth/login` → retorna `accessToken`, `refreshToken` e `roles`.
- O `accessToken` é mantido em memória (Pinia) e o `refreshToken` persiste no `localStorage`.
- Requests usam `Authorization: Bearer <accessToken>` via interceptor do Axios.
- Em `401`, o interceptor tenta `POST /auth/refresh` e repete a requisição uma única vez.
- Em `403`, a aplicação exibe o feedback retornado pelo backend.

---

## Funcionalidades principais

- Login com validação básica (campos obrigatórios) e dica de credenciais.
- Dashboard:
  - Campo de `customerId` obrigatório (feedback visual).
  - Consulta do limite atual e informações VIP via `/info`.
  - Atualização de limite (exibe sucesso/erro). O botão é exibido apenas para usuários com `CREDIT_LIMIT_ADMIN`.
  - Histórico paginado com ordenação; a paginação aciona o backend com `page`, `size` e `sort`.
  - Tabela com rolagem vertical quando há mais de 5 itens (evita scroll da página).

---

## Tecnologias e bibliotecas

- [Vue 3](https://vuejs.org/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Pinia](https://pinia.vuejs.org/) — estado global (auth, toasts)
- [TanStack Query](https://tanstack.com/query/latest) — cache e estado de dados assíncronos
- [Axios](https://axios-http.com/) — cliente HTTP com interceptors
- [vue-router](https://router.vuejs.org/) — rotas (`/login` e `/`)
- [lucide-vue-next](https://www.npmjs.com/package/lucide-vue-next) — ícones

O layout utiliza CSS próprio (arquivo `src/styles/ui.css`) com uma paleta inspirada no visual da SuitPay.

---

## Estrutura resumida

```
src/
  assets/
  components/
    ui/
      BaseButton.vue
      BaseInput.vue
      DataTable.vue
      ToastContainer.vue
  lib/
    axios.ts
    creditApi.ts
  stores/
    auth.ts
    toast.ts
  views/
    Login.vue
    Dashboard.vue
  App.vue
  main.ts
  styles/ui.css
```

---

## Dicas de desenvolvimento

- Se o backend estiver fora do ar ou com CORS incorreto, as requisições ficarão pendentes/recusarão. Verifique o Network do DevTools.
- Ajuste o `VITE_API_BASE_URL` e reinicie o `pnpm dev` quando mudar o host/porta do backend.
- O campo `customerId` aceita apenas números. Para VIP, o input de novo limite respeita o mínimo indicado.

---

