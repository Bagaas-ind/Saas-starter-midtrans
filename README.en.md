<!-- Project logo -->
<div align="center">
<img src="docs/assets/saas-starter-logo.svg" alt="SaaS Starter Midtrans logo" width="620">

### A SaaS starter built with Next.js, Supabase, PostgreSQL, and Midtrans Snap.

<p><a href="https://saas-starter-midtrans.vercel.app/"><strong>🌐 Live Demo</strong></a> · <a href="https://github.com/Bagaas-ind/Saas-starter-midtrans/issues">🐛 Report a Bug</a> · <a href="https://github.com/Bagaas-ind/Saas-starter-midtrans/pulls">🤝 Contribute</a></p>
<p>
<img src="https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs" alt="Next.js 15">
<img src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" alt="React 19">
<img src="https://img.shields.io/badge/TypeScript-Ready-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/Tailwind_CSS-UI-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
<img src="https://img.shields.io/badge/Supabase-Backend-3FCF8E?logo=supabase&logoColor=white" alt="Supabase">
<img src="https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL">
<img src="https://img.shields.io/badge/Midtrans-Snap-00A5E5" alt="Midtrans Snap">
</p>
<p><img src="https://img.shields.io/badge/MVP-Sandbox_Verified-brightgreen" alt="Sandbox MVP verified"> <img src="https://img.shields.io/badge/Production-Not_Ready-red" alt="Not production ready"> <img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License"></p>

[🇮🇩 Bahasa Indonesia](README.md) · **🇬🇧 English**
</div>

---

## 📌 Overview

**SaaS Starter — Midtrans** is a foundation for subscription-based SaaS applications. It combines authentication, a protected dashboard, Free/Pro/Enterprise plan examples, Midtrans Snap checkout, payment webhooks, and subscription entitlements backed by Supabase PostgreSQL.

This repository is a starter kit to fork and customize, not a hosted SaaS product ready to serve customers without further work.

## ✅ Project status and verification

**The demonstration/Sandbox MVP has passed an end-to-end test by the maintainer.** On November 28, 2026, a Pro Builder payment of IDR 149,000 reached Midtrans `settlement`, changed the account to Pro/Active, unlocked the sample Pro Analytics feature, and appeared as Paid in Transaction History.

| Area | Status |
| --- | --- |
| Sign-up/sign-in and protected dashboard | ✅ Working on the demo |
| Midtrans Snap checkout creation | ✅ Sandbox tested |
| Webhook signature verification | ✅ Implemented |
| IDR currency and exact amount validation | ✅ Implemented in database RPC |
| Atomic fulfillment, row locking, and event deduplication | ✅ Implemented |
| 30-day subscription after valid payment | ✅ Verified with Sandbox settlement |
| Transaction history and sample gated feature | ✅ Verified in dashboard |
| Live/Production payments | ⏳ Not tested |

> **Important:** “Sandbox Verified” does not mean production-ready. The verified result covers one successful Sandbox payment. Complete a security review, integration/concurrency testing, and configuration checks in your own environment before accepting real payments.

## ✨ Features

- 🔐 **Authentication** — sign-up, sign-in, and sessions with Supabase Auth.
- 📊 **Dashboard** — current plan and transaction history for signed-in users.
- 💳 **Midtrans Snap** — creates paid-plan orders using database prices.
- 🔔 **Verified webhook** — validates notification signatures; browser redirects are not proof of payment.
- ⚛️ **Atomic fulfillment** — PostgreSQL RPC validates amount/currency, locks the order and profile, and records unique events to prevent duplicate entitlement grants.
- 🗓️ **30-day access** — valid settlement/capture activates a plan for 30 days; same-plan renewals extend from the current active period end.
- 🧾 **Transaction history** — order ID, plan, amount, payment method, status, and date.
- 🔒 **Database access control** — RLS scopes profile/transaction data to each user; browser roles cannot read webhook events.
- 🧪 **CI** — GitHub Actions runs unit tests, TypeScript checks, and production builds.

### Current limitations

- Payments currently use **one-time checkout with a 30-day access period**, not recurring/automatic billing.
- Plans and dashboard features are examples; this starter does not automatically provide every service described in the sample plan copy.
- Automated refunds, proration, tax invoices, usage metering, team management, and a complete billing portal are not included.
- The public demo may use Sandbox configuration. Use your own accounts, credentials, and database for your deployment.

## 🧰 Built with

| Technology | Purpose |
| --- | --- |
| Next.js 15 + React 19 | Framework and UI |
| TypeScript + Tailwind CSS | Type safety and styling |
| Supabase Auth | Authentication |
| Supabase PostgreSQL | Database, RLS, and RPC |
| Midtrans Snap | Checkout and payment notifications |
| Zod | Input/environment validation |
| Vitest | Unit tests |

## 🚀 Run locally

**Requirements:** Node.js 22+, npm, Git, a Supabase project, and a Midtrans Sandbox account for payment testing.

### 1. Clone and install

```bash
git clone https://github.com/Bagaas-ind/Saas-starter-midtrans.git
cd Saas-starter-midtrans
npm install
```

### 2. Create your environment file

**Windows PowerShell**
```powershell
Copy-Item .env.example .env.local
```

**Windows CMD**
```cmd
copy .env.example .env.local
```

**macOS / Linux**
```bash
cp .env.example .env.local
```

Set `.env.local` using your own project credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY
MIDTRANS_SERVER_KEY=SB-Mid-server-YOUR_SANDBOX_SERVER_KEY
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-YOUR_SANDBOX_CLIENT_KEY
MIDTRANS_IS_PRODUCTION=false
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Never commit `.env.local`. Never expose `SUPABASE_SERVICE_ROLE_KEY` or `MIDTRANS_SERVER_KEY` to the browser or GitHub.

### 3. Set up Supabase

1. Create a Supabase project and open **SQL Editor**.
2. Run the complete [`supabase/schema.sql`](supabase/schema.sql) file.
3. Confirm that `plans`, `profiles`, `transactions`, and `webhook_events` exist.
4. Ensure the SQL completes without errors.

The schema creates the tables, signup profile trigger, sample plans, RLS policies, application-role grants, and fulfillment RPC. If your database already contains tables/data, back it up and review changes before applying the schema.

### 4. Configure authentication

In **Supabase → Authentication → URL Configuration**:
- Site URL: `http://localhost:3000`
- Add `http://localhost:3000/auth/callback` to Allowed Redirect URLs.

For deployment, add your production domain and matching callback URL.

### 5. Start the app

```bash
npm run dev
```

Open http://localhost:3000.

## 💸 Test with Midtrans Sandbox

**Do not use real payment details or real money for testing.**

1. Switch your Midtrans dashboard to **Sandbox**.
2. Add the Sandbox Server Key and Client Key to `.env.local`.
3. Keep `MIDTRANS_IS_PRODUCTION=false`.
4. Set the Payment Notification URL to `https://YOUR_PUBLIC_HOST/api/payment/webhook`.
5. For localhost, use an HTTPS tunnel because Midtrans cannot send webhooks to `localhost`.
6. Restart the app, sign up/sign in, and select Pro or Enterprise.
7. Complete checkout using the test methods and data provided by Midtrans Sandbox.
8. Wait for the server notification and verify the transaction and plan in the dashboard.

### Payment flow

```text
Select a plan
   |
POST /api/payment/create
   |  Verify user, read DB price, create Snap order
   v
Midtrans Snap Checkout
   |
POST /api/payment/webhook
   |  Validate payload + signature, IDR, and amount
   v
fulfill_midtrans_transaction (PostgreSQL RPC)
   |  Lock order/profile, deduplicate event,
   |  update status, grant entitlement once
   v
Dashboard: subscription + transaction history
```

Payment state is determined by a valid server-side Midtrans notification, not the browser redirect. If webhook processing fails, the endpoint returns non-2xx so Midtrans can retry.

## 🧪 Local checks

```bash
npm test
npx tsc --noEmit
npm run build
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm test` | Unit tests |
| `npx tsc --noEmit` | TypeScript check |
| `npm run build` | Production build |
| `npm run start` | Run production build |

## 📁 Project structure

```text
.
├── .github/workflows/  # CI
├── docs/assets/        # Logo
├── src/
│   ├── app/api/payment/ # Checkout and webhook
│   ├── app/auth/        # Auth callback
│   ├── app/dashboard/   # Dashboard and billing
│   ├── components/
│   ├── lib/midtrans/    # Payment logic and signature
│   ├── lib/supabase/    # Supabase clients
│   └── types/
├── supabase/schema.sql
├── .env.example
├── CONTRIBUTING.md
├── SECURITY.md
└── package.json
```

## 🔐 Before Production

This application **must not be considered ready for live payments** just because the Sandbox test passed. Before enabling Production keys, complete at least:

- [ ] Independent security review of auth, APIs, RLS, RPC, and secret handling.
- [ ] Integration tests against a separate Supabase project, including roles/grants and a fresh database setup.
- [ ] Tests for duplicate webhooks, out-of-order notifications, retries, and concurrency.
- [ ] Verify all Midtrans states: capture/fraud, settlement, deny, cancel, and expire.
- [ ] Add rate limiting, request-size limits, monitoring, and alerting.
- [ ] Test refunds, disputes, transaction reconciliation, and customer-support procedures.
- [ ] Prepare Production HTTPS/domain/callbacks, backups, secret rotation, and privacy policy.
- [ ] Run a safe end-to-end test with a Midtrans Production account before accepting customers.

See [SECURITY.md](SECURITY.md). Never share keys or customer payment data.

## 🤝 Contributing

Bug fixes, tests, documentation, accessibility, and security improvements are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before contributing.

## 📄 License

[MIT License](LICENSE).

---

<div align="center">

**Start with this foundation, then build your own SaaS product.** ⚡

<sub>Provided “as is”, without warranty. Review, secure, and test the application before using it with real customers.</sub>
</div>
