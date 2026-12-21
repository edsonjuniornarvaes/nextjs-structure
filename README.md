# nextjs-structure

Estrutura de estudo em Next.js (2021) com tela de login e CRUD de usuários: listagem paginada, criação e edição, consumindo uma API externa via `fetch`.

## Stack

- Next.js 16.5 (pages router) + React 19.3
- React Bootstrap 2 + Bootstrap 5
- TanStack Table 9 (listagem/paginação; substitui o antigo `react-table` v7)
- React Toastify 11, Styled Components 6

## Como rodar

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de produção
npm start       # serve o build
```

## Estrutura

```
src/
  components/
    login.jsx          # formulário de login (POST, espera access_token)
    user/form.jsx      # formulário de criar/editar usuário
    user/list.jsx      # tabela paginada de usuários (editar/excluir)
  pages/
    index.js           # / (login)
    home.jsx           # /home
    user/users.jsx     # /user/users (listagem)
    user/create.jsx    # /user/create
    user/[...update].jsx # /user/users/:id (edição)
    _app.js            # Bootstrap, ToastContainer, Font Awesome
  styles/              # globals.css, Home.module.css
public/                # favicon, vercel.svg
```

## Scripts

| Script | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm start` | Serve o build |

## Status e limitações

Projeto de estudo, sem deploy configurado neste repo. A integração com backend ficou incompleta no código original: as chamadas usam URLs relativas (`users`, `users/:id`) e o login faz `fetch('')`, sem base de API configurada e sem envio do token nas requisições seguintes (`Authorization` vazio). Para usar de verdade é preciso apontar essas chamadas para uma API real (login retornando `access_token` e CRUD `/users`) e guardar/enviar o token.

Em 2026-12-21: Next 10 -> 16.5, React 17 -> 19.3, Bootstrap 4 -> 5, React Bootstrap 1 -> 2 (`Form.Row`/`as="select"` migrados), `react-table` v7 -> TanStack Table 9, Toastify 7 -> 11; removidas deps não usadas (Material-UI alpha, Emotion, namor). Validação: `npm install` e `npm run build` verdes (7 rotas prerenderizadas). Fluxo com API real não testado (backend inexistente no repo).
