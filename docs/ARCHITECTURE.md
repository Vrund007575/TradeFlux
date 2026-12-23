# Architecture

TradeFlux is a monorepo. One Git repository contains the application and the libraries it uses. pnpm resolves local packages via `workspace:*` and records exact dependencies in a single project lockfile. Turborepo runs tasks in dependency order and caches production output. A folder with just a README is a reservation and has no runtime or installation cost.

| Directory           | Responsibility                                                                         |
| ------------------- | -------------------------------------------------------------------------------------- |
| apps/web            | Next.js App Router frontend. This is the only runnable app.                            |
| apps/api            | Reserved for NestJS and Fastify                                                        |
| apps/worker         | Reserved for asynchronous work                                                         |
| packages/ui         | Shared shadcn components, Base UI behavior, class merging, container and design tokens |
| packages/types      | Shared TypeScript contracts when two workspaces need the same data shape               |
| packages/validation | Shared Zod schemas and Node validation tests                                           |
| packages/config     | Strict TypeScript defaults inherited by each compiled workspace                        |
| packages/database   | Reserved for PostgreSQL and Prisma                                                     |
| services/ml         | Reserved for Python and machine learning                                               |
| infra               | Future infrastructure configuration                                                    |
| docs                | Decisions, instructions, measurements and roadmap                                      |

## Web application

The alias `@/` resolves to `apps/web/src/`. Import shared components through package exports, for example `@tradeflux/ui/components/button`.

| Path under src      | Responsibility                                                                     |
| ------------------- | ---------------------------------------------------------------------------------- |
| app                 | Routes, root layout, metadata, robots and sitemap                                  |
| components/layout   | Header, mobile sheet, theme control and footer                                     |
| components/shared   | Web-specific reusable elements such as the brand                                   |
| features/home       | Homepage sections, read-only demo data, shipment selector and order preview        |
| features/auth       | Login, signup, verification, recovery, password guidance and typed preview service |
| features/onboarding | Company setup forms, progress, in-memory draft and review                          |
| hooks               | Reusable browser behavior when needed                                              |
| lib                 | Web-only utilities when needed                                                     |
| config              | Navigation and site origin                                                         |
| types               | Types private to this app when needed                                              |
| styles              | Global typography, focus, reduced motion and visual treatments                     |

Next.js renders the public content at build time. The browser adds interactions for the theme, navigation sheet, order dialog and shipment selector. Only the appearance preference persists locally. The map is decorative. The routes and shipment details are readable in text. Its dotted silhouette is derived from [Natural Earth 1:110m land](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/) in the public domain. The logo, map and Geist font are served locally.

## Design system

Semantic tokens in `packages/ui/src/theme.css` define foreground, surfaces, accent, status and focus colors for both themes. The app imports those tokens and explicitly scans shared components for Tailwind classes. Use a 4px spacing unit and 8–12px corner radii. The default theme follows the operating system until changed.

shadcn copies editable component source into the repository. Both components.json files use the Base Vega registry style and Lucide. Add future primitives from the web workspace, verify they land in packages/ui, and review their imports. Use the existing `@tradeflux/ui/lib/utils` helper to merge classes.

## Registration preview

The App Router route group `app/(preview)` wraps the five authentication pages and `onboarding/*`. The parentheses keep the group name out of public URLs. Shared metadata disables indexing for these pages. The public homepage remains outside this provider and loads no form libraries.

Server layouts render the two-column auth design and the onboarding shell. Client components handle user input with React Hook Form. The Zod resolver runs shared schemas from packages/validation. The web app owns labels, form errors and the preview adapter. The shared UI package supplies the searchable Base UI combobox. The preview uses local country data and build-time IANA time zones.

Only synthetic profile and business fields cross page boundaries via the layout's React context. Forms keep passwords and one-time codes local. Navigation uses fixed routes and section anchors. A new page load has an empty draft. See [Authentication](AUTHENTICATION.md) and [Onboarding](ONBOARDING.md).

## Future boundaries

Keep feature-specific data local until an API contract exists. Shared types describe data during development. Shared validation schemas check input at runtime. A future API must independently validate every request. Database access and tenant authorization belong on the server. Introduce organization membership, authorization tests and tenant isolation before handling real business records. No backend, business verification, document processing, tracking or financial service runs today.
