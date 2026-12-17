# French Connect

Infraestrutura digital que liga estudantes, professores, universidades, escolas, organizações e oportunidades no espaço francófono.

> **Estado:** Sprint 0 (Foundation) concluída — fundação técnica, sem funcionalidades de negócio.
> Relatórios: [`docs/SPRINT-0-REPORT.md`](docs/SPRINT-0-REPORT.md) · [`docs/SPRINT-0-FINAL-REVIEW.md`](docs/SPRINT-0-FINAL-REVIEW.md)

## Objetivo

Fornecer a base técnica (arquitetura, autenticação/autorização, Design System, layouts e rotas) sobre a qual as próximas sprints constroem as funcionalidades. Nesta fase existem **apenas placeholders** nas páginas de negócio; Login, Registo, OTP, Dashboard e base de dados chegam na Sprint 1.

## Tecnologias

| Área        | Escolha                                                                    |
| ----------- | -------------------------------------------------------------------------- |
| UI          | React 19, TypeScript 6 (`strict`, `noUncheckedIndexedAccess`)              |
| Build       | Vite 8                                                                     |
| Rotas       | React Router 7 (`createBrowserRouter`, rotas `lazy`)                       |
| Estilos     | Tailwind CSS 4 (tokens CSS) + Radix UI (primitivas acessíveis) + CVA       |
| Animação    | Framer Motion (um só easing, respeita `prefers-reduced-motion`)            |
| Estado      | Zustand                                                                    |
| Formulários | React Hook Form + Zod 4 (`useZodForm`)                                     |
| Backend     | Supabase (Auth, PostgreSQL, Storage) — cliente único em `src/lib/supabase` |
| Qualidade   | Vitest + Testing Library, ESLint 9, Prettier                               |
| Deploy      | Vercel                                                                     |

## Arquitetura

SPA organizada **por features** sobre uma camada partilhada. As dependências só descem.

```
Apresentação   layouts/ · routes/ · app/
Features       features/<domínio>/     API pública = index.ts
Partilhado     components/ · hooks/ · lib/ · config/ · constants/ · services/ · stores/ · types/ · utils/
Fronteira      lib/supabase  →  Supabase Auth · PostgreSQL · Storage
```

**Rotas** (`src/routes/index.tsx`): públicas → só-visitantes (`GuestOnly`) → fluxos de auth em qualquer estado → área autenticada (`RequireAuth` → `RequireRole`). Cada feature regista as suas rotas em `routes.tsx`.

**Autenticação vs. autorização**

- *Autenticação:* sessão Supabase.
- *Autorização:* roles e permissões em `src/lib/rbac` (TypeScript garante que toda role tem permissões definidas).

## Como começar

```bash
npm install
cp .env.example .env.local   # preencher VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY
npm run dev
```

## Scripts

| Comando              | Descrição                          |
| -------------------- | ---------------------------------- |
| `npm run dev`        | Servidor de desenvolvimento        |
| `npm run build`      | Build de produção                  |
| `npm run typecheck`  | Verificação TypeScript             |
| `npm run lint`       | ESLint (0 avisos)                  |
| `npm test`           | Testes (Vitest)                    |
| `npm run format`     | Prettier                           |

## Variáveis de ambiente

| Variável                 | Obrigatória     | Descrição                                                                 |
| ------------------------ | --------------- | ------------------------------------------------------------------------- |
| `VITE_SUPABASE_URL`      | Sim (Sprint 1+) | URL do projeto Supabase                                                    |
| `VITE_SUPABASE_ANON_KEY` | Sim (Sprint 1+) | Chave anónima pública                                                     |
| `VITE_APP_URL`           | Não             | URL pública da app; usado nos links de redirecionamento de auth (Sprint 1). Por omissão, `window.location.origin`. |
| `VITE_DEV_MOCK_ROLE`     | Não             | Só em `npm run dev`: `student`, `teacher`, `organization` ou `admin` para pré-visualizar a área autenticada sem login. Ignorada (e removida do bundle) em produção. |

Tudo o que começa por `VITE_` é **público** no browser — nunca colocar segredos aqui. Sem credenciais a app arranca em modo não autenticado (aviso na consola em dev).

## Deploy (Vercel)

Framework: Vite · Build: `npm run build` · Output: `dist`. Definir as variáveis acima nas *Environment Variables*. O `vercel.json` trata do fallback de SPA, cache de `/assets` e cabeçalhos de segurança (`nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

## Convenções

**Arquitetura**

1. Entre features, importar **apenas** pelo `index.ts`. Código partilhado nunca depende de features (excepção: `layouts/` usa `features/auth`).
2. Caminhos só via `ROUTES` (`src/constants/routes.ts`); chaves de `localStorage` via `STORAGE_KEYS`.
3. Um único cliente Supabase (`@/lib/supabase`). Respostas Supabase passam por `unwrap()`.
4. Nova role = uma entrada em `ROLES` + uma em `ROLE_PERMISSIONS` (o TypeScript recusa compilar se faltar uma).
5. Páginas: `export default`, carregadas com `lazy()` no `routes.tsx` da feature.

**Código**

- Código e comentários em inglês; textos da interface em português.
- Imports com alias `@/`. Componentes e primitivas importam-se pelo ficheiro (`@/components/ui/button`), não por barrels.
- `import type` / `type` inline (regra ESLint).
- Formulários: `useZodForm` + `FormInput`/`FormSelect`/… (ARIA ligado em `Field`). O `Button` tem `type="button"` por omissão: **botões de submissão precisam de `type="submit"`**.
- Combinar classes com `cn()` (`@/lib/utils`).

**Design System** (`src/styles/globals.css`)

- Cores, sombras e raios **só por tokens** (`bg-primary`, `text-muted-foreground`, `shadow-md`…). Nada de hex em componentes.
- Escala tipográfica: `text-h1…h4`, `text-body`, `text-small`, `text-caption` para conteúdo. Nas primitivas de controlo (`components/ui`) usa-se `text-sm` (mesmo tamanho, altura de linha compacta).
- Escala de elevação: `shadow-sm` (cartões) → `shadow-md` (menus) → `shadow-lg` (diálogos, gaveta).
- Guia vivo em `/design-system` (só em desenvolvimento).

**Qualidade antes de abrir PR:** `npm run typecheck && npm run lint && npm test && npm run build`.
