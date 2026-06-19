# Ryckelmy Fernandes — Site pessoal & portfólio

Site pessoal moderno (Next.js + TypeScript + Tailwind CSS) com foco em
**Business Intelligence, Prevenção de Perdas, Gestão de Estoque e Automação**.
Dark mode por padrão, animações suaves, totalmente responsivo e otimizado para SEO.

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** (dark mode por classe)
- **Framer Motion** (animações de entrada e scroll)
- **next-themes** (alternância de tema sem flash)
- **lucide-react** + **react-icons** (ícones)

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:3000
```

Build de produção:

```bash
npm run build
npm run start
```

## Estrutura

```
app/
  layout.tsx      # metadados/SEO, fonte Inter, providers
  page.tsx        # composição das seções + JSON-LD
  providers.tsx   # ThemeProvider + MotionConfig
  globals.css     # Tailwind + utilitários (glass, grid, gradiente)
  icon.svg        # favicon
components/        # Navbar, Hero, About, Projects, Philosophy, TechStack,
                   # Timeline, Articles, Contact, Footer, Reveal, etc.
lib/data.ts        # ⭐ conteúdo central: perfil, projetos, timeline, artigos
```

## Personalização (edite só o `lib/data.ts`)

Em [`lib/data.ts`](lib/data.ts) ajuste:

- `profile.email`, `profile.linkedin`, `profile.github`
- `profile.resumeUrl` → coloque o PDF em `public/curriculo-ryckelmy-fernandes.pdf`
- projeto **SAPP** → `demoUrl` apontando para o deploy do SAPP quando publicar
- `projects`, `timeline`, `articles` para adicionar/editar conteúdo

> Pendências de conteúdo: confirmar handle do **GitHub**, e-mail público e
> adicionar o arquivo do **currículo** em `public/`.

## Deploy

Pronto para **Vercel**: importe o repositório e faça deploy (zero config).
Também funciona em Netlify/Cloudflare com adapter de Next.
