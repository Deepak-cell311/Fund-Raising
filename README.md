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

Local setup (Node.js 20+):
1. `cd fund-raising/backend && npm ci && npm test && npm start` (loopback port 5000).
2. In another terminal, `cd fund-raising && pnpm install --frozen-lockfile && pnpm dev` (port 5173; local /api proxy).
3. Choose a campaign, click simulate, then confirm. The result must clearly say no payment was made. Opening the payment URL in a fresh navigation without state requires choosing an amount again.

For split-host deployment, set `VITE_API_URL` to the approved HTTPS backend origin at build time and `FRONTEND_ORIGINS` to the exact frontend origin(s) on the backend. No default external backend URL. Coordinate frontend/backend deployment before exposing the candidate. Remove any genuine historical database credentials from service settings and rotate them independently; do not use the old DB. Historical tracked .env remains in Git history and requires owner-directed cleanup if needed; do not open or disclose it. No migration or deletion of historical data is performed. Real donation/payment functionality, authentic operator access, privacy and deployment validation are out of scope.
