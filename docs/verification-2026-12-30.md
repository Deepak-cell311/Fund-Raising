# Release candidate verification — 30 December 2026

Scope: the safe fictional demo branch, starting at `2f62a878c45b487522360d80ce2ef1548f931f67`. No live account, real donor details, real transaction or legacy database used.

## Dependency changes and security scans

Actual npm registry audit of the original frozen npm graphs: backend 7 findings (3 critical, 3 high, 1 moderate); frontend 25 (2 critical, 14 high, 7 moderate, 2 low). The backend is stateless and no longer uses mongoose/MongoDB, dotenv, date-fns or the direct body-parser package. Remove those unused dependencies; update Express to 4.22.3 and patched transitives. The frontend now uses Vite 8.4.6, React Router DOM 7.18.8 and compatible Vite React plugin 6.4.0; update audited transitives, keep React 18. There are no parallel stale pnpm lockfiles. Exact dependency versions are in each npm lock.

Fresh `npm ci --omit=dev --ignore-scripts` backend and `npm ci --ignore-scripts` frontend on Node 24.24.0/npm 11.21.3 succeeded. Backend runtime and full frontend audit each returned **0 known vulnerabilities** on this date. This is a registry scan, not assurance of complete security. The frontend install emitted an ESLint 9 support warning; lint migration is a separate task.

## Tests

Backend real HTTP, disposable loopback API: **6/6 pass**.

1. Startup without database credentials; no-store response.
2. All retired donor/history routes fail closed with HTTP 410.
3. Valid preset returns only fictional stateless simulation fields.
4. Non-preset values, wrong types, arrays, donor fields are rejected.
5. Incorrect/malformed JSON and oversized payloads handled.
6. Exact origin allowed and arbitrary origin denied.

Actual Vite 8 production build completed; source built into JS, CSS and local campaign image, no external build credentials. YAML parses and read-only CI jobs defined. Remote jobs are not yet proven by this document.

Actual Chromium 390×844 and 1440×900, independently serving the production-built static files and real loopback API with exact cross-origin CORS:

- Seven client routes return HTTP 200 via the explicit frontend Vercel route-map simulation; opened directly and reloaded, visible expected headings. Missing API/asset/unknown paths remain 404 in this static harness.
- A direct payment URL without campaign state requires selecting a preset amount again.
- ₹5,000 fictional pledge calls the real local backend POST, exact four-field response and explicit no-money message.
- Structured feedback preview requires rating, shows selected area, sends/saves nothing, resets on reload.
- Return to dashboard; no browser page errors or horizontal overflow on tested route screens.

Reproduce with `fund-raising/scripts/verify-spa.py` and README setup. These are **local** tests of the route mapping, not a real Vercel frontend preview. The existing Vercel project is backend-only; separate frontend preview, exact deployed origin configuration and HTTPS end-to-end smoke remain necessary. No production merge or promotion is implied. No real payment/donation or customer data collection.
