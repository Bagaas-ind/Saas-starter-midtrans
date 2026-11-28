# SaaS Starter Midtrans

An open-source starter kit for building SaaS applications with Next.js, Supabase, PostgreSQL, and Midtrans Snap.

The project brings together authentication, a dashboard, sample plans, checkout, payment webhooks, and access provisioning after a successful payment. It is intended as a codebase to study and extend, not as a hosted SaaS product or a complete billing platform.

<p>
  <a href="https://saas-starter-midtrans.vercel.app/">Live demo</a> ·
  <a href="README.md">Bahasa Indonesia</a> ·
  <a href="https://github.com/Bagaas-ind/Saas-starter-midtrans/issues">Issues</a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs" alt="Next.js 15">
  <img src="https://img.shields.io/badge/React-19-149ECA?logo=react" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase" alt="Supabase">
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/Midtrans-Snap-00A5E5" alt="Midtrans Snap">
</p>

**Status:** Sandbox MVP verified · Production not verified · MIT License

---

## About

SaaS Starter Midtrans is a reference implementation of a basic SaaS application flow with payments handled by Midtrans Snap.

Included features:

- Sign-up, sign-in, and session handling with Supabase Auth.
- A dashboard for plan and transaction activity.
- Sample Free, Pro, and Enterprise plans.
- Midtrans Snap transaction creation using prices stored in the database.
- A webhook endpoint that receives payment notifications and verifies their signatures.
- PostgreSQL RPC for provisioning access after a valid payment.
- Transaction history.
- Light and dark themes.

The plans and dashboard features are examples. Adapt them to the requirements of your own application.

## Payment flow

```text
User selects a plan
        |
        v
POST /api/payment/create
        |
        v
Midtrans Snap Checkout
        |
        v
Midtrans sends a notification
        |
        v
POST /api/payment/webhook
        |
        v
Verify notification and process transaction
        |
        v
PostgreSQL RPC updates access
        |
        v
Dashboard displays the latest state
```

Payment status is not determined by the browser redirect. Access is updated server-side after a valid Midtrans notification has been processed.

## Sandbox test result

On November 28, 2026, one Sandbox transaction was tested successfully:

| Detail | Result |
| --- | --- |
| Plan | Pro Builder |
| Amount | IDR 149,000 |
| Midtrans status | `settlement` |
| Account status | Pro / Active |
| Pro Analytics access | Unlocked |
| Transaction history | Paid |

This records one successful end-to-end Sandbox flow. It does not mean every payment state, webhook condition, or Production payment has been tested.

## Technology

| Technology | Purpose |
| --- | --- |
| Next.js 15, React 19 | Application framework and UI |
| TypeScript | Type checking |
| Tailwind CSS | Styling |
| Supabase Auth | Authentication and sessions |
| PostgreSQL | Data, RLS, and RPC |
| Midtrans Snap | Checkout and payment notifications |
| Zod | Input validation |
| Vitest | Unit tests |

## Run locally

### Requirements

- Node.js 22 or later
- npm and Git
- A Supabase project
- A Midtrans Sandbox account for payment testing

### 1. Clone the repository

```bash
git clone https://github.com/Bagaas-ind/Saas-starter-midtrans.git
cd Saas-starter-midtrans
npm install
```

### 2. Configure environment variables

Create `.env.local` from `.env.example`.

PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Windows CMD:

```cmd
copy .env.example .env.local
```

macOS or Linux:

```bash
cp .env.example .env.local
```

Set the values for your own services:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY
MIDTRANS_SERVER_KEY=SB-Mid-server-YOUR_SANDBOX_SERVER_KEY
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-YOUR_SANDBOX_CLIENT_KEY
MIDTRANS_IS_PRODUCTION=false
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Do not commit `.env.local`. `SUPABASE_SERVICE_ROLE_KEY` and `MIDTRANS_SERVER_KEY` are server-side secrets. Never expose them in client-side code or publish them.

### 3. Set up Supabase

1. Create a Supabase project.
2. Open the SQL Editor.
3. Run the contents of `supabase/schema.sql`.
4. Check that the tables and functions were created successfully.

The schema includes application tables, a profile trigger on signup, sample plans, RLS, grants, and the fulfillment RPC. If the database already contains data, review the schema and make a backup before applying it.

### 4. Configure authentication URLs

In **Supabase → Authentication → URL Configuration**, use these local development values:

- Site URL: `http://localhost:3000`
- Allowed Redirect URL: `http://localhost:3000/auth/callback`

Update the URLs when deploying to your own domain.

### 5. Start the app

```bash
npm run dev
```

Open http://localhost:3000.

## Test with Midtrans Sandbox

Use Sandbox credentials from your Midtrans dashboard. Do not use real money for testing.

1. Make sure your Midtrans account is in Sandbox mode.
2. Add the Sandbox Server Key and Client Key to `.env.local`.
3. Keep `MIDTRANS_IS_PRODUCTION=false`.
4. Set the Payment Notification URL to `https://YOUR_PUBLIC_HOST/api/payment/webhook`.
5. If the app runs on localhost, use an HTTPS tunnel so Midtrans can send notifications.
6. Restart the app, sign in, and select a paid plan.
7. Complete checkout with Sandbox test data.
8. Check the transaction and plan after the webhook has been processed.

## Run checks

```bash
npm test
npx tsc --noEmit
npm run build
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm test` | Run unit tests |
| `npx tsc --noEmit` | Check TypeScript |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |

## Repository structure

```text
.
├── .github/workflows/
├── docs/assets/
├── src/
│   ├── app/api/payment/
│   ├── app/auth/
│   ├── app/dashboard/
│   ├── components/
│   ├── lib/midtrans/
│   ├── lib/supabase/
│   └── types/
├── supabase/schema.sql
├── .env.example
├── CONTRIBUTING.md
├── SECURITY.md
└── package.json
```

## Current limitations

- Payments use one-time checkout with a 30-day access period. Recurring billing and auto-debit are not implemented.
- Plans and dashboard features are examples, not a complete SaaS service.
- Automated refunds, proration, tax invoices, usage metering, team management, and a full billing portal are not included.
- The test result documented here is one Sandbox transaction. Live/Production payments have not been verified.

## Before Production

Do not enable Production keys just because Sandbox succeeded. Complete these checks first:

- [ ] Independent security review of auth, APIs, RLS, RPC, and secret handling.
- [ ] Integration tests against a separate Supabase project and a fresh database.
- [ ] Test duplicate webhooks, out-of-order notifications, retries, and concurrency.
- [ ] Verify all relevant Midtrans transaction states.
- [ ] Add rate limiting, request-size limits, monitoring, and alerting.
- [ ] Prepare refund, dispute, reconciliation, and customer-support processes.
- [ ] Prepare HTTPS, domain, Production callbacks, backups, secret rotation, and a privacy policy.
- [ ] Run a safe Production end-to-end test before accepting customers.

See [SECURITY.md](SECURITY.md) as well.

## Contributing

Bug reports, suggestions, and documentation improvements are welcome. For larger changes, open an issue first. To contribute code:

1. Fork the repository.
2. Create a branch for your change.
3. Run the relevant tests and checks.
4. Open a Pull Request describing the change and test results.

See [CONTRIBUTING.md](CONTRIBUTING.md) for additional guidance.

## License

Distributed under the [MIT License](LICENSE).
