# Relatório final — Sprint 0

## 1. Arquitetura escolhida

**SPA em React + TypeScript (Vite), organizada por features sobre uma camada partilhada.**

```
Camada de apresentação   layouts/ · routes/ · app/
Camada de features       features/<domínio>/   (independentes, API pública via index.ts)
Camada partilhada        components/ · hooks/ · lib/ · config/ · constants/ · services/ · stores/ · types/ · utils/
Fronteira externa        lib/supabase  (único cliente) → Supabase Auth · PostgreSQL · Storage
```

Dependências só descem. Features não se importam mutuamente; código partilhado nunca depende de features (excepção controlada: `layouts/` usa `features/auth`).

## 2. Stack técnica

| Área | Escolha |
|------|--------|
| UI | React 19 + TypeScript 6 (strict + noUncheckedIndexedAccess) |
| Build | Vite 8 |
| Rotas | React Router 7 (createBrowserRouter + lazy) |
| Estilos | Tailwind CSS 4 + Radix UI + CVA |
| Animação | Framer Motion |
| Estado | Zustand |
| Formulários | React Hook Form + Zod |
| Backend | Supabase |
| Qualidade | Vitest, ESLint 9, Prettier |
| Deploy | Vercel |

## 3. Resultados de qualidade

- `tsc --noEmit`: 0 erros
- ESLint: 0 erros e 0 avisos
- Prettier: todos os ficheiros formatados
- Testes: 22 testes a passar
- Build de produção: OK (sem sourcemaps nem código de desenvolvimento no bundle)

## 4. Decisões de design

- Design System baseado em tokens CSS (cores, tipografia, sombras, raios).
- Escala tipográfica: `text-h1`…`text-h4`, `text-body`, `text-small`, `text-caption`.
- Autenticação vs autorização claramente separadas (RBAC em `src/lib/rbac`).
- Um único cliente Supabase.
- Rotas protegidas com `RequireAuth` e `RequireRole`.

## 5. O que não está incluído (Sprint 1+)

- Login / Registo / OTP reais
- RLS nas tabelas
- Dados reais de utilizadores
- Funcionalidades de negócio (dashboard, oportunidades, etc. são placeholders)

## 6. Conclusão

A Sprint 0 estabelece a fundação técnica estável, type-safe e pronta para receber as funcionalidades das próximas sprints.
