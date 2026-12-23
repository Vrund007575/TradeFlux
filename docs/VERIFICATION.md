# TradeFlux verification

## Step 2 production checks

Chrome tested the homepage and all ten preview routes at 320, 375, 425, 768, 1024, 1366, 1440 and 1920 CSS pixels. Pages fit without horizontal scrolling. Each preview route included noindex. The populated onboarding forms, review and completion also passed width checks. Light and dark themes were exercised with reduced motion enabled.

The synthetic desktop and mobile registration journeys covered validation errors, password visibility and feedback, generic recovery, reset states, pasting a code, Backspace, wrong and expired codes, selecting roles and countries by keyboard, optional Indian labels, multiple markets, currency, Back, review edits, completion and restart. The resend control enabled after 60 seconds and restarted its countdown. The browser checks found no unexpected external or form submission requests, console errors, or test credentials in local storage, session storage or cookies. The homepage interactions were checked again.

Run `pnpm test` for the seven focused validation tests. The one-off browser checks and reports live in the local ignored .verification folder. The production homepage was measured again with Lighthouse 13.9.1 at localhost port 3100.

| Preset  | Performance | Accessibility | Best Practices | SEO |     LCP | CLS |   TBT |
| ------- | ----------: | ------------: | -------------: | --: | ------: | --: | ----: |
| Mobile  |         100 |           100 |            100 | 100 | 0.760 s |   0 | 47 ms |
| Desktop |         100 |           100 |            100 | 100 | 0.209 s |   0 |  0 ms |

These are local lab runs for the public page only. Real-user INP, physical hardware, screen readers and other browser engines have not been evaluated.

## Step 1 verification

## Local production run

Lighthouse 13.9.1 audited the optimized Next.js homepage at `http://localhost:3100/` in headless Chrome. The mobile run used default settings. The desktop run used the desktop preset. These are individual lab measurements on this machine.

| Preset  | Performance | Accessibility | Best Practices | SEO |     LCP | CLS |   TBT |
| ------- | ----------: | ------------: | -------------: | --: | ------: | --: | ----: |
| Mobile  |         100 |           100 |            100 | 100 | 0.764 s |   0 | 70 ms |
| Desktop |         100 |           100 |            100 | 100 | 0.455 s |   0 |  0 ms |

LCP measures when the largest visible element appears. CLS measures unexpected movement. TBT measures total main-thread blocking in the lab. INP requires real-user interaction data to assess the field target. Local results vary by machine and run. Lighthouse also reported optimization opportunities around JavaScript and render-blocking CSS.

## Repeat the audit

1. Run `pnpm build` and `pnpm start` from the root. Open the URL that Next.js prints.
2. In Chrome DevTools, choose Lighthouse and select Performance, Accessibility, Best Practices and SEO. Run navigation audits for mobile and desktop separately.
3. Review the browser console and network panel. Check the logo, map, robots and sitemap. Confirm the correct site origin before any public release.

## Browser checks

Chrome was tested with Playwright Core 1.66.1 at 320, 375, 425, 768, 1024, 1366, 1440 and 1920 CSS pixels. No page-level horizontal overflow remained. Tests covered header and footer destinations, mobile navigation, theme persistence after reload, shipment changes, keyboard access to the skip link, opening the preview with Enter, closing with Escape and returning focus. The production interaction run reported no console errors or warnings.

Check the same behaviors after changes. Review both themes and reduced motion. Browser emulation cannot verify every real device or assistive technology.
