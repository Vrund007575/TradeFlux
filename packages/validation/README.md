# Shared form validation

Import account schemas from `@tradeflux/validation/auth` and business schemas from `@tradeflux/validation/onboarding`. Zod checks runtime inputs and infers the TypeScript types. The country data comes from countries-list. Run `pnpm test` at the repository root. All tests use invented information. Future services must validate their own requests and enforce authorization separately.
