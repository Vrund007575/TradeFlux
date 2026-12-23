# Company onboarding preview

Start at [signup](http://localhost:3000/signup) and continue through the verification preview. Use fictional business information and leave registration identifiers blank unless testing with invented values.

## Five steps

| Step and route              | Behavior                                                                                                                                                                                                                          |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 · /onboarding/role        | Select at least one of seven business activities. Use Tab and Space to select multiple cards. These choices have no effect on permissions.                                                                                        |
| 2 · /onboarding/company     | Enter legal name, type, industry, location, contact and optional identifiers. Search by the beginning of a country name and choose an option. The calling code is suggested and editable.                                         |
| 3 · /onboarding/preferences | Pick an activity, currency, language, IANA time zone, monthly shipment range and measurement system. Search for multiple import and export markets and remove selections with their labeled controls. Notifications are optional. |
| 4 · /onboarding/review      | Review the user profile, roles, company, location, contact, identifiers, trade settings and notifications. Edit profile details inline. Other Edit links open the relevant step or section. Use Save and review to return.        |
| 5 · /onboarding/complete    | Read the company and activity summary. Return home or use Restart demo to discard the draft and open signup.                                                                                                                      |

## Example walkthrough

1. Choose Importer and Exporter.
2. Enter Fictional Logistics, Partnership and Logistics. Choose Japan and then India to compare identifier labels. Enter Test State, Demo City, `000000`, Example Road 00, `demo@example.test`, calling code +91 and `0000000000`. These are illustrative inputs.
3. Choose Both, INR, English, Asia/Kolkata, 11–50 shipments and Metric. Add Japan to imports and Germany to exports. Select Payment reminders if desired.
4. Edit the business location and change the city. Confirm the selected countries and roles are preserved. Complete setup.
5. Restart or refresh. A missing draft on review or completion shows recovery guidance.

## State and validation

The shared layout creates a DemoProvider in `features/onboarding/hooks/demo-state.tsx`. React context keeps synthetic details in the active preview without storage, query strings or analytics. The useStep hook saves a validated step on Continue and preserves incomplete fields when navigating back. Review rechecks the data and excludes passwords and codes. Internal Next.js links retain the provider. A hard reload clears it.

The Zod schemas in `packages/validation/src/onboarding.ts` check required text, supported options, email, country, phone length and time zone. Optional websites use HTTP or HTTPS. Optional establishment years cannot be in the future. Employee counts must be positive whole numbers when provided. Unicode names, addresses and alphanumeric postal codes are supported. India uses optional GSTIN and IEC labels. No registration number, phone ownership or legal status is verified. Language preference does not translate the app and alerts send nothing.

The stepper communicates progress. Shared controls handle labels, error associations and navigation. Country selectors reuse the Base UI SearchSelect from packages/ui. Company and preference components own the business labels and option sets.

## Future responsibilities

Connect createOrganization to an authenticated NestJS endpoint only after the server can check identity and tenant membership. Validate all fields again on the server, define authorized organization creation and invitation rules, and keep business activities separate from system roles. Establish access, retention and deletion rules for identifiers before collecting real information. Add duplicate submission handling, retries, explicit errors, and tests for cross-tenant access. Persistence, notifications, translations and document verification remain future work.
