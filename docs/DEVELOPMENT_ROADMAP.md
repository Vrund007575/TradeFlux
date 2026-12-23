# Development roadmap

## Step 1 · Frontend foundation

The initial scope covers the workspace, shared design system, static homepage, demo preview, local workflows and documentation. Feature descriptions illustrate the product direction. All business data is illustrative.

## Step 2 · Authentication and company onboarding preview

The frontend covers login, registration, password recovery, reset scenarios, demo verification, roles, company details, preferences, editable review and completion. Data stays in memory. The shared validation package includes schema tests. See [Authentication](AUTHENTICATION.md) and [Onboarding](ONBOARDING.md).

## Proposed Step 3 · Dashboard shell

After approval, add a dashboard layout with responsive navigation, a page title, and an overview using typed local fixtures. Reuse the current UI package. Provide loading, empty and error examples. Include only working destinations.

Check keyboard navigation, mobile menus, contrast and both themes. Run the root checks and confirm the public homepage remains static. Keep authentication, persistence and integrations outside this proposed milestone.

## Later stages for discussion

1. Agree on the organization, user and role model. Design tenant isolation and access tests.
2. Introduce a server, database and authentication with the first protected workflow.
3. Build orders, products, trading partners, documents, shipments and payments one vertical slice at a time.
4. Evaluate background processing, document extraction, compliance assistance, search and prediction against real requirements.
5. Assess deployment, monitoring, backup and recovery. Evaluate blockchain verification only if a concrete business need warrants it.

Review each milestone before starting the next. This roadmap does not authorize deployment or new services.
