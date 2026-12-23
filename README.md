# TradeFlux

TradeFlux is a global trade management platform in development. The public homepage includes a demo order list and shipment preview. Step 2 adds frontend previews of account forms, email verification and company setup. Use fictional information only. Forms send no information to a server. Refreshing clears the draft.

## Run locally on Windows

Use Node.js 24 LTS, pnpm 12.30.1 and Git. Open a PowerShell terminal in VS Code.

```powershell
Set-Location D:\TradeFlux
pnpm.cmd install --frozen-lockfile
pnpm.cmd dev
```

Open [localhost:3000](http://localhost:3000) or the URL printed by Next.js if that port is busy. Stop the server with **Ctrl+C** in the same terminal. You only need to install again on a fresh checkout or after dependency changes. The `.cmd` suffix lets PowerShell use the Windows launcher when script execution is restricted.

The home route is [page.tsx](apps/web/src/app/page.tsx). Hero text and the sample dashboard live in [features/home](apps/web/src/features/home). Save a change there and Next.js updates the browser during development.

## Try the registration preview

1. Open [signup](http://localhost:3000/signup). Use an invented name, `demo@example.test`, and a fictional passphrase of at least 15 characters. Accept the demo terms.
2. Continue to verification. Enter `123456` for the preview or `000000` for an expired example. No email is sent.
3. Pick one or more activities, enter a fictional company, choose markets and preferences, and review. Try editing one section before completing setup.
4. Return home or restart the demo. No account, permissions or organization are created.

See [Authentication](docs/AUTHENTICATION.md) for login, recovery and reset examples and [Onboarding](docs/ONBOARDING.md) for a complete example company.

## Root commands

| Command             | Purpose                                                  |
| ------------------- | -------------------------------------------------------- |
| `pnpm dev`          | Run the local Next.js development server through Turbo   |
| `pnpm test`         | Run shared schema tests with Node.js                     |
| `pnpm lint`         | Check source code with ESLint and fail on warnings       |
| `pnpm typecheck`    | Generate route types and check all TypeScript workspaces |
| `pnpm format`       | Format source and documentation with Prettier            |
| `pnpm format:check` | Check formatting without writing files                   |
| `pnpm build`        | Produce an optimized build in `apps/web/.next`           |
| `pnpm start`        | Serve a completed production build on localhost          |

Use `pnpm.cmd` for any of these commands in restricted PowerShell. Stop the development server before starting production on the same port.

## Environment and dependencies

No secrets, external APIs or environment file are required. To change the canonical URL, robots and sitemap, copy [apps/web/.env.example](apps/web/.env.example) to `apps/web/.env.local`, set `SITE_URL` to the full site origin and rebuild. It defaults to `http://localhost:3000`.

Install packages in the workspace that imports them, for example with `pnpm --filter @tradeflux/web add <package>`. Keep the root lockfile with the manifests. A frozen install checks that they agree. The pnpm store caches package files, while the workspace uses local node_modules links.

## Project guide

- [Architecture and folder map](docs/ARCHITECTURE.md)
- [Step-by-step roadmap](docs/DEVELOPMENT_ROADMAP.md)
- [Verification and performance](docs/VERIFICATION.md)
- [Guidance for future contributors](AGENTS.md)
