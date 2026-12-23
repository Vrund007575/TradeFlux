# Authentication preview

Use **synthetic information only**. The pages illustrate form behavior without creating accounts, sending email, updating passwords, setting session cookies or granting access. They are directly accessible and marked noindex. The public sitemap contains only the homepage.

## Walkthrough

| Route            | What to try                                                                                                                                                                                                                                                     |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| /login           | Try an invalid email and an empty password. Enter `demo@example.test` and a fictional password, toggle visibility, select Remember me and press Enter. The result explains that integration is pending. Remember me has no persistence.                         |
| /signup          | Enter an invented first and last name, a work email and the same fictional passphrase twice. Try `sample harbor voyage only`. Accept the demo conditions and choose Create account. The success message links to verification.                                  |
| /forgot-password | Use the recovery link on login. Submit an email to view the same generic response for every valid address. Retry the resend interface or open the reset preview.                                                                                                |
| /reset-password  | Choose valid, expired and invalid scenarios. For the valid case, submit two matching new passwords to see the success preview. No token exists.                                                                                                                 |
| /verify-email    | The address is masked. Type or paste `123456` for the success preview, `000000` for expired, or another six-digit value for an error. Resend becomes available after 60 seconds. Change email returns to signup. Success opens [business setup](ONBOARDING.md). |

## Components and validation

The shared auth layout contains the original shipping illustration, brand and theme control. Form components live in `apps/web/src/features/auth/components`. They use the shared input, label and button primitives. React Hook Form tracks values and errors. Its resolver checks the schemas in `packages/validation/src/auth.ts`. The submit button indicates pending work, while inline messages and Sonner announce outcomes.

Login requires a valid email and nonempty password. Registration requires nonblank names, valid email, demo consent and a matching confirmation. New passwords use at least 15 Unicode code points. Spaces and paste are supported. There is no character-class requirement. The four-level indicator uses length and distinct characters as a local estimate. Repetitive or predictable passphrases can fool it. This estimate does not determine acceptance.

The verification control uses input-otp with one labeled numeric input and six visual slots. The countdown hook derives remaining time from a deadline. The preview adapter alone handles the example codes. Neither code indicates a verified identity. No Google sign-in integration is present.

Only first name, last name and email are passed from registration to the in-memory draft. Passwords and codes stay local to their respective forms and are cleared after successful submission. Forms use a non-network submission method and React handlers. The app writes no account data to browser storage or URLs. Browser password managers are independent of the app, so avoid real credentials.

## Future integration

The typed contract in `features/auth/types/service.ts` describes signIn, signUp, requestPasswordReset, resetPassword, verifyEmail, resendVerificationCode and createOrganization. The adapter in `features/auth/services/preview.ts` simulates latency and returns preview outcomes. It performs no network operations.

Before enabling real accounts, agree on the NestJS and Better Auth request, response and error contracts. Implement a separate real adapter and handle server outcomes explicitly. Remove demo codes, scenario choices and sample-only text from the real flow. Wire recovery, email delivery, verification expiry, retry limits, session lifecycle and consent records to the server. Keep recovery responses generic. Plan Google OAuth separately if approved. Test failure, retry, sign-out and cross-organization access before release. Do not trust a page visit or client result as proof of identity.
