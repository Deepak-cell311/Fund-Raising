# Fund-Raising


![fund-raising-psi vercel app_](https://github.com/user-attachments/assets/6498fb47-fa08-46db-be86-65b373745a9f)
![fund-raising-psi vercel app_ (1)](https://github.com/user-attachments/assets/e1618416-287b-4e6c-95c3-a033f3bb27be)
![fund-raising-psi vercel app_ (2)](https://github.com/user-attachments/assets/f89fec69-761f-4e40-9daa-fb07e31cafd2)
![fund-raising-psi vercel app_ (3)](https://github.com/user-attachments/assets/13d61ace-ccf1-4fc9-9479-2dac6f3a85a6)
![fund-raising-psi vercel app_ (4)](https://github.com/user-attachments/assets/92d2bcd0-e113-43f1-8a12-d3078802e5cf)
![fund-raising-psi vercel app_ (5)](https://github.com/user-attachments/assets/00d472bf-96c0-4aca-8e15-0abf12563a11)
![fund-raising-psi vercel app_ (6)](https://github.com/user-attachments/assets/58f4661f-3db0-46cc-ac2d-a346fda25d80)

## Safe portfolio simulation

This independent demo represents no charity and processes no donations, payments or donor information. Dashboard values and transaction history are fictional presentation samples. The retired `/api/donations` and `/api/payments` endpoints return 410 without reading/writing the old database. The new `POST /api/demo-pledges` accepts only a preset numeric amount and returns a stateless simulation result. There is no database connection, credentials, transaction receipt, storage or external provider.

Local setup (tested with Node.js 24.24.0 and npm 11.21.3):
1. `cd fund-raising/backend && npm ci --ignore-scripts && npm test && npm start` (loopback port 5000).
2. In another terminal, `cd fund-raising && npm ci --ignore-scripts && npm run dev` (port 5173; local /api proxy).
3. Choose a campaign, click simulate, then confirm. The result must clearly say no payment was made. Opening the payment URL in a fresh navigation without state requires choosing an amount again.

For split-host deployment, set `VITE_API_URL` to the approved HTTPS backend origin at build time and `FRONTEND_ORIGINS` to the exact frontend origin(s) on the backend. No default external backend URL. Coordinate frontend/backend deployment before exposing the candidate. Remove any genuine historical database credentials from service settings and rotate them independently; do not use the old DB. Historical tracked .env remains in Git history and requires owner-directed cleanup if needed; do not open or disclose it. No migration or deletion of historical data is performed. Real donation/payment functionality, authentic operator access, privacy and deployment validation are out of scope.

## Frontend and API release candidate
- Use **npm** in both roots; the stale parallel pnpm lockfiles were removed so CI and future Vercel builds install the same audited dependency graph.
- The existing Vercel deployment project is rooted in `fund-raising/backend`; it is **not** the frontend. Do not repurpose that project or change its production alias.
- When a separate free frontend preview is authorized, select `fund-raising` as its root, Vite, Node 24.x, `npm ci`, `npm run build`, and `dist`. The frontend `vercel.json` narrowly rewrites the seven defined client routes to `index.html`; API and missing asset paths are not rewritten. See [Vercel Vite documentation](https://vercel.com/docs/frameworks/frontend/vite).
- Preview and production must use their own exact allowed HTTPS API/frontend origins, and validate the retired routes, allowed pledge, direct URL refreshes and assets before promotion. No real payment or legacy database connection. Do not enter donor data or credentials into the demo.
- Feedback is a local unsaved structured preview, not a real submission or support channel.

### Reproduce release QA
Run backend tests and production audit in `fund-raising/backend`. Build and audit from `fund-raising`, using `VITE_API_URL=http://127.0.0.1:5000 npm run build` for the isolated browser contract. Start the backend on loopback with `FRONTEND_ORIGINS=http://127.0.0.1:4173 npm start`. Install Playwright for Python (`python -m pip install playwright==1.62.0`, then `python -m playwright install chromium`) and run `python scripts/verify-spa.py` from the frontend root. This tests the built files with the exact route mapping on a local static server and the separate local API, not actual Vercel routing or production.
