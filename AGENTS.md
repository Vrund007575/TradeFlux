# TradeFlux contributor guide

TradeFlux is a global trade management platform for importers, exporters and their partners. Step 1 contains the public preview. Step 2 adds frontend-only account and company setup flows. Read docs/AUTHENTICATION.md and docs/ONBOARDING.md before working on these flows. Read README.md and docs/ARCHITECTURE.md before changing module boundaries. Follow the user's current milestone. Discuss the next step before implementing it.

## Workspace

- Work in the existing repository root. On this Windows machine it is D:\TradeFlux. Use Node.js 24 LTS, pnpm 12.30.1 and Turborepo. Use pnpm.cmd if PowerShell blocks pnpm.ps1.
- Keep project dependencies local. Update pnpm-lock.yaml with pnpm. Preserve strict peer checks. Keep TypeScript within the peer range of eslint-config-next.
- The runnable application is apps/web with Next.js App Router, React, strict TypeScript, Tailwind CSS, Geist and next-themes. The shared packages provide UI, types and compiler defaults.
- Keep future API, worker, database, ML and infrastructure folders as placeholders until requested. Avoid speculative dependencies and cloud resources.

## Implementation conventions

- Use Server Components by default. Isolate browser state and event handlers in small Client Components. Keep the homepage static and avoid external scripts.
- Use @/ for web source and @tradeflux/ui for the shared shadcn Base UI primitives. Keep Lucide icons, theme tokens and accessibility patterns consistent. Prefer existing primitives to duplicate components.
- Keep domain behavior in features, layout in components/layout and generic UI in packages/ui. Use strict types, descriptive names and small components. Avoid any, type suppressions and hardcoded secrets.
- Label sample records as demo data. Keep navigation functional. Provide semantic headings, keyboard access, visible focus, reduced motion, responsive layouts and accessible contrast in both themes.

## Preview boundaries

- Share Zod schemas through @tradeflux/validation. Use React Hook Form with zodResolver. Keep account form state local and use the (preview) layout provider for synthetic profile and organization fields.
- Never persist or log credentials, verification codes, personal details or business identifiers. Never add them to URLs. Use synthetic test data. Keep auth and onboarding pages noindex and outside the public sitemap.
- The preview service only illustrates client behavior. Never use sample codes, role choices, route state or a completed screen to authorize actions. Keep any future real service separate and enforce access on the server.
- Preserve Back, Edit and Restart behavior, keyboard interactions, clear demo notices and both themes. No backend, real sign-in, delivery, OAuth, dashboard or deployment is included in Step 2.

## Checks

Run pnpm format, pnpm test, pnpm lint, pnpm typecheck and pnpm build from the root. Check the production homepage in a browser after UI changes. The viewport list and measurement procedure are in docs/VERIFICATION.md.

Target 100 for performance, accessibility, best practices and SEO on production Lighthouse. Aim for LCP below 1.5 seconds, CLS below 0.05, lab TBT below 100 ms and real-user INP below 100 ms. Report measured results and limitations. Update the relevant docs with architecture decisions and completed work.
