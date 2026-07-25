# Soheil AI Systems — Premium Link Hub

A Persian-first, bilingual personal brand and conversion landing page for **Soheil Hajiheidari (سهیل حاجی حیدری)** and **Soheil AI Systems**. It is designed for mobile visitors arriving from Instagram and turns a short social interaction into a clear path toward services, selected work, official channels, and project conversations.

> Screenshot placeholder: add a verified production screenshot at `docs/preview.jpg` after the public deployment is live.

## Features

- Persian-first RTL experience with instant English LTR switching
- Saved language preference with a safe Persian default
- Premium dark/navy, chrome, and restrained blue visual system
- Conversion-focused hero, capability, pain/value, work, and contact sections
- Centralized, validated social and contact links; unset optional links stay hidden
- Centralized bilingual content, capabilities, and scalable project data
- Responsive image formats and mobile-first layouts from 320 px upward
- Reduced-motion support, keyboard navigation, semantic HTML, and strong focus states
- Persian initial HTML, Person/Organization JSON-LD, canonical metadata, Open Graph, robots, and sitemap
- Automated GitHub Pages deployment with custom-domain support

## Stack

- React 19
- TypeScript
- Vite
- Framer Motion
- Lucide React
- Custom responsive CSS
- pnpm

## Local development

Requirements: Node.js 22+ and pnpm 10+.

```bash
pnpm install
pnpm dev
```

Run the production quality gates:

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm preview
```

## Content configuration

- Social/contact URLs and projects: `src/config/site.ts`
- Persian and English interface content: `src/i18n/content.ts`
- Brand assets: `public/brand/`

Unset LinkedIn, Telegram, Bale, and WhatsApp values deliberately use `TODO_*` markers. The application validates them and hides the corresponding actions until a real HTTPS URL is provided.

## Deployment

Pushes to `main` run the GitHub Pages workflow in `.github/workflows/deploy-pages.yml`. Vite uses relative production asset paths so the build supports both the repository Pages URL and `https://go.soheilai.com/`.

See [DEPLOYMENT.md](DEPLOYMENT.md) for GitHub Pages settings, DNS configuration, HTTPS, and verification steps.

## Project structure

```text
src/
  components/   Shared UI primitives
  config/       Links, identity, projects, and asset paths
  hooks/        Persisted locale state
  i18n/         Centralized Persian and English content
  sections/     Conversion-oriented page sections
  styles/       Global visual system and responsive behavior
  types/        Shared TypeScript contracts
public/
  brand/        Official identity assets and optimized derivatives
  CNAME         GitHub Pages custom domain
  robots.txt    Search crawler policy
  sitemap.xml   Canonical page sitemap
```

## Branding notice

The Soheil AI Systems logo, portrait, name, and associated brand assets are proprietary materials. Their inclusion in this repository does **not** grant a license for reuse, redistribution, modification, impersonation, or use in derivative branding. Code licensing, if added separately, does not override this notice.
