<!-- SaaS Starter Midtrans -->
<div align="center">
  <img src="docs/assets/saas-starter-logo.svg" alt="SaaS Starter Midtrans" width="620">
  <h1>Build your SaaS. Skip the boring setup.</h1>
  <p><strong>Fondasi SaaS modern dengan autentikasi, dashboard, dan pembayaran Midtrans — siap kamu pelajari, fork, dan kembangkan.</strong></p>
  <p><a href="https://saas-starter-midtrans.vercel.app/"><strong>🚀 Coba Live Demo</strong></a> · <a href="#-mulai-membangun">⚡ Quick Start</a> · <a href="https://github.com/Bagaas-ind/Saas-starter-midtrans/issues">💬 Diskusi & Bug</a> · <a href="https://github.com/Bagaas-ind/Saas-starter-midtrans/pulls">🤝 Kontribusi</a></p>
  <p>
    <img src="https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs">
    <img src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white">
    <img src="https://img.shields.io/badge/TypeScript-Ready-3178C6?logo=typescript">
    <img src="https://img.shields.io/badge/Tailwind_CSS-UI-06B6D4?logo=tailwindcss">
    <img src="https://img.shields.io/badge/Supabase-Backend-3FCF8E?logo=supabase">
    <img src="https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql">
    <img src="https://img.shields.io/badge/Midtrans-Snap-00A5E5">
  </p>
  <p><img src="https://img.shields.io/badge/Sandbox-MVP%20Verified-22C55E"> <img src="https://img.shields.io/badge/Production-Not%20Verified-EF4444"> <img src="https://img.shields.io/badge/License-MIT-8B5CF6"></p>
  <p><strong>🇮🇩 Bahasa Indonesia</strong> · <a href="#english-version">🇬🇧 Read in English</a></p>
</div>

---

> **Punya ide SaaS, tapi tidak mau menghabiskan waktu dari nol untuk auth, dashboard, database, dan pembayaran?** Mulai dari fondasi ini. Pelajari cara kerjanya, sesuaikan dengan produkmu, lalu bangun sesuatu yang benar-benar milikmu.

## ✨ Kenalan dengan SaaS Starter

**SaaS Starter — Midtrans** adalah starter kit open-source untuk developer yang ingin membangun aplikasi SaaS menggunakan Next.js, Supabase, PostgreSQL, dan Midtrans Snap.

Ini bukan platform SaaS hosted atau produk billing lengkap. Ini adalah **starting point yang bisa kamu fork**: autentikasi, dashboard, contoh paket, checkout, webhook, dan pemberian akses setelah pembayaran dirangkai dalam satu project.

### Kenapa mulai dari sini?

- 🧱 **Mulai dari fondasi, bukan halaman kosong.** Struktur aplikasi dan alur inti sudah tersedia.
- 💳 **Pembayaran bukan sekadar tombol.** Status pembayaran diproses melalui notifikasi server Midtrans yang diverifikasi.
- 🔐 **Backend punya aturan akses.** Supabase Auth, PostgreSQL, RLS, dan RPC bekerja bersama.
- 🧪 **Eksplorasi dengan Sandbox.** Pelajari alur pembayaran tanpa memakai uang sungguhan.
- 🛠️ **Tetap milikmu.** Fork, ubah desain, sesuaikan paket, dan kembangkan modul sesuai kebutuhan.

## 🌟 Apa yang sudah tersedia?

| Modul | Yang bisa kamu gunakan |
| --- | --- |
| 🔐 Authentication | Registrasi, login, dan session dengan Supabase Auth |
| 📊 Dashboard | Ringkasan paket dan aktivitas transaksi pengguna |
| 💎 Plan examples | Contoh paket Free, Pro, dan Enterprise yang dapat disesuaikan |
| 💳 Checkout | Membuat transaksi Midtrans Snap berdasarkan harga dari database |
| 🔔 Payment webhook | Verifikasi signature notifikasi Midtrans |
| ⚙️ Entitlement | Aktivasi akses setelah pembayaran valid melalui PostgreSQL RPC |
| 🧾 Transaction history | Riwayat order, nominal, metode pembayaran, dan status |
| 🌗 UI theme | Light mode dan dark mode |
| 🧪 Quality checks | Unit test, TypeScript check, dan production build |

## 🎉 Bukti pengujian Sandbox

Pada **28 November 2026**, maintainer berhasil menguji satu pembayaran Sandbox:

- Paket: **Pro Builder**
- Nominal: **Rp149.000**
- Status Midtrans: settlement
- Hasil: akun berubah menjadi **Pro / Active**
- Akses contoh **Pro Analytics** terbuka
- Transaksi muncul sebagai **Paid** di Transaction History

Ini adalah bukti satu alur end-to-end Sandbox yang berhasil — bukan klaim bahwa seluruh skenario pembayaran atau transaksi Production telah teruji.

## 🧭 Bagaimana pembayaran bekerja?

```text
User memilih paket
       │
       ▼
POST /api/payment/create
       │  autentikasi + harga dari database
       ▼
Midtrans Snap Checkout
       │
       ▼
Midtrans mengirim payment notification
       │
       ▼
POST /api/payment/webhook
       │  validasi signature, nominal, dan currency
       ▼
PostgreSQL: fulfill_midtrans_transaction
       │  lock transaksi/profil + deduplikasi event
       ▼
Paket dan masa akses diperbarui
       │
       ▼
Dashboard menampilkan status terbaru
```

**Prinsip penting:** redirect browser bukan bukti pembayaran. Perubahan status dan pemberian akses bergantung pada notifikasi server Midtrans yang valid.

## 🧰 Teknologi

| Teknologi | Peran |
| --- | --- |
| [Next.js 15](https://nextjs.org/) + [React 19](https://react.dev/) | Framework aplikasi dan UI |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | Styling antarmuka |
| [Supabase Auth](https://supabase.com/) | Autentikasi dan session |
| [PostgreSQL](https://www.postgresql.org/) | Data, RLS, dan fulfillment RPC |
| [Midtrans Snap](https://midtrans.com/) | Checkout dan payment notification |
| [Zod](https://zod.dev/) | Validasi input |
| [Vitest](https://vitest.dev/) | Unit testing |

## ⚡ Mulai membangun

**Prasyarat:** Node.js 22+, npm, Git, project Supabase, dan akun Midtrans Sandbox untuk mencoba checkout.

### 1. Clone project

```bash
git clone https://github.com/Bagaas-ind/Saas-starter-midtrans.git
cd Saas-starter-midtrans
npm install
```

### 2. Buat environment file

Windows PowerShell:
```powershell
Copy-Item .env.example .env.local
```

Windows CMD:
```cmd
copy .env.example .env.local
```

macOS / Linux:
```bash
cp .env.example .env.local
```

Isi .env.local dengan kredensial milikmu:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY
MIDTRANS_SERVER_KEY=SB-Mid-server-YOUR_SANDBOX_SERVER_KEY
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-YOUR_SANDBOX_CLIENT_KEY
MIDTRANS_IS_PRODUCTION=false
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Jangan commit .env.local.** SUPABASE_SERVICE_ROLE_KEY dan MIDTRANS_SERVER_KEY adalah secret server-side. Jangan pernah menaruhnya di client code atau membagikannya.

### 3. Siapkan database Supabase

1. Buat project di Supabase.
2. Buka **SQL Editor**.
3. Jalankan seluruh isi [supabase/schema.sql](supabase/schema.sql).
4. Pastikan tabel dan fungsi berhasil dibuat tanpa error.

Schema menyiapkan tabel, trigger profil saat signup, paket contoh, RLS, grants, dan RPC fulfillment. Jika database sudah berisi data, backup dan tinjau perubahan sebelum menjalankan schema.

### 4. Atur URL autentikasi

Di **Supabase → Authentication → URL Configuration**:
- Site URL: http://localhost:3000
- Allowed Redirect URLs: http://localhost:3000/auth/callback

Tambahkan domain dan callback yang sesuai saat deploy.

### 5. Jalankan aplikasi

```bash
npm run dev
```

Buka **http://localhost:3000** dan mulai eksplorasi.

## 💸 Coba pembayaran Sandbox

Gunakan kredensial dan metode simulasi dari Midtrans Sandbox — **jangan gunakan uang sungguhan untuk pengujian**.

1. Pilih mode Sandbox pada dashboard Midtrans.
2. Masukkan Sandbox Server Key dan Client Key ke .env.local.
3. Pastikan MIDTRANS_IS_PRODUCTION=false.
4. Atur Payment Notification URL menjadi https://YOUR_PUBLIC_HOST/api/payment/webhook.
5. Untuk localhost, gunakan HTTPS tunnel agar Midtrans dapat mengirim webhook.
6. Restart aplikasi, login, lalu pilih paket berbayar.
7. Selesaikan checkout menggunakan data simulasi Sandbox.
8. Periksa status transaksi dan paket pada dashboard setelah webhook diproses.

## 🧪 Jalankan pemeriksaan

```bash
npm test
npx tsc --noEmit
npm run build
```

| Perintah | Kegunaan |
| --- | --- |
| npm run dev | Development server |
| npm test | Unit tests |
| npx tsc --noEmit | TypeScript check |
| npm run build | Production build |
| npm run start | Menjalankan production build |

## 🗂️ Struktur project

```text
.
├── .github/workflows/   # CI workflow
├── docs/assets/         # Project logo
├── src/
│   ├── app/api/payment/ # Checkout dan webhook
│   ├── app/auth/        # Auth callback
│   ├── app/dashboard/   # Dashboard dan billing
│   ├── components/      # UI components
│   ├── lib/midtrans/    # Payment dan signature logic
│   ├── lib/supabase/    # Supabase clients
│   └── types/
├── supabase/schema.sql  # Database schema dan RPC
├── .env.example
├── CONTRIBUTING.md
├── SECURITY.md
└── package.json
```

## 🧩 Batasan yang perlu kamu tahu

Transparansi lebih penting daripada badge yang terlihat keren:

- Pembayaran saat ini menggunakan **one-time checkout** dengan masa akses 30 hari — belum recurring billing atau auto-debit.
- Paket dan fitur dashboard adalah contoh. Starter ini tidak otomatis menyediakan semua layanan pada deskripsi paket.
- Refund otomatis, prorata, invoice pajak, usage metering, manajemen tim, dan billing portal lengkap belum tersedia.
- Pengujian yang berhasil dilaporkan di sini adalah satu transaksi Sandbox. Pembayaran live/Production belum diverifikasi.

## 🚦 Sebelum Production

Jangan aktifkan Production key hanya karena Sandbox berhasil. Lengkapi pemeriksaan berikut:

- [ ] Audit keamanan independen untuk auth, API, RLS, RPC, dan secret handling.
- [ ] Integration test pada project Supabase terpisah dan database kosong.
- [ ] Uji webhook duplikat, notifikasi tidak berurutan, retry, dan concurrency.
- [ ] Verifikasi seluruh status Midtrans yang relevan.
- [ ] Tambahkan rate limiting, batas ukuran request, monitoring, dan alert.
- [ ] Siapkan proses refund, dispute, rekonsiliasi, dan customer support.
- [ ] Siapkan HTTPS, domain, callback Production, backup, rotasi secret, dan privacy policy.
- [ ] Jalankan end-to-end test Production secara aman sebelum menerima pelanggan.

Baca juga [SECURITY.md](SECURITY.md).

## 🤝 Ikut membangun

Punya ide, menemukan bug, atau ingin memperbaiki dokumentasi? Kontribusi sangat terbuka.

1. Fork repository ini.
2. Buat branch baru untuk perubahanmu.
3. Jalankan test dan pemeriksaan yang relevan.
4. Kirim Pull Request dengan penjelasan yang jelas.

Baca [CONTRIBUTING.md](CONTRIBUTING.md) sebelum mulai.

## 📄 Lisensi

Project ini menggunakan [MIT License](LICENSE). Silakan gunakan, pelajari, fork, dan kembangkan sesuai ketentuan lisensi.

---

<a id="english-version"></a>
<details>
<summary><strong>🇬🇧 Read this README in English</strong></summary>

> **Have a SaaS idea, but don't want to spend your first days wiring up auth, dashboards, databases, and payments?** Start with this foundation. Learn how it works, shape it around your product, and build something that is truly yours.

## ✨ Meet SaaS Starter

**SaaS Starter — Midtrans** is an open-source starter kit for developers building SaaS applications with Next.js, Supabase, PostgreSQL, and Midtrans Snap.

It is not a hosted SaaS platform or a complete billing product. Think of it as a **forkable starting point**: authentication, a dashboard, sample plans, checkout, webhooks, and payment-based access granting are brought together in one project.

### Why start here?

- 🧱 **Start with a foundation, not a blank screen.** The core application structure and flows are already here.
- 💳 **Payments are more than a button.** Payment state is handled through verified server-side Midtrans notifications.
- 🔐 **Backend access has rules.** Supabase Auth, PostgreSQL, RLS, and RPC work together.
- 🧪 **Experiment with Sandbox.** Explore the payment flow without using real money.
- 🛠️ **Make it yours.** Fork it, restyle it, customize the plans, and build the modules your product needs.

## 🌟 What's included?

| Module | What you get |
| --- | --- |
| 🔐 Authentication | Sign-up, sign-in, and sessions with Supabase Auth |
| 📊 Dashboard | User plan overview and transaction activity |
| 💎 Plan examples | Customizable Free, Pro, and Enterprise examples |
| 💳 Checkout | Midtrans Snap transactions using database-defined prices |
| 🔔 Payment webhook | Midtrans notification signature verification |
| ⚙️ Entitlements | Access activation after valid payment through PostgreSQL RPC |
| 🧾 Transaction history | Order, amount, payment method, and status |
| 🌗 UI theme | Light mode and dark mode |
| 🧪 Quality checks | Unit tests, TypeScript checks, and production build |

## 🎉 Sandbox verification

On **November 28, 2026**, the maintainer successfully tested one Sandbox payment:

- Plan: **Pro Builder**
- Amount: **IDR 149,000**
- Midtrans status: settlement
- Result: account changed to **Pro / Active**
- Sample **Pro Analytics** access was unlocked
- Transaction appeared as **Paid** in Transaction History

This documents one successful end-to-end Sandbox flow. It does not claim that every payment scenario or Production transaction has been tested.

## 🧭 How payments work

```text
User selects a plan
       │
       ▼
POST /api/payment/create
       │  authenticate + read price from database
       ▼
Midtrans Snap Checkout
       │
       ▼
Midtrans sends payment notification
       │
       ▼
POST /api/payment/webhook
       │  verify signature, amount, and currency
       ▼
PostgreSQL: fulfill_midtrans_transaction
       │  lock transaction/profile + deduplicate event
       ▼
Plan and access period are updated
       │
       ▼
Dashboard displays the latest state
```

**Important:** a browser redirect is not proof of payment. Payment state and access granting depend on a valid server-side Midtrans notification.

## 🧰 Built with

| Technology | Role |
| --- | --- |
| [Next.js 15](https://nextjs.org/) + [React 19](https://react.dev/) | Application framework and UI |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | Interface styling |
| [Supabase Auth](https://supabase.com/) | Authentication and sessions |
| [PostgreSQL](https://www.postgresql.org/) | Data, RLS, and fulfillment RPC |
| [Midtrans Snap](https://midtrans.com/) | Checkout and payment notifications |
| [Zod](https://zod.dev/) | Input validation |
| [Vitest](https://vitest.dev/) | Unit testing |

## ⚡ Get started

**Prerequisites:** Node.js 22+, npm, Git, a Supabase project, and a Midtrans Sandbox account for checkout testing.

### 1. Clone the project

```bash
git clone https://github.com/Bagaas-ind/Saas-starter-midtrans.git
cd Saas-starter-midtrans
npm install
```

### 2. Create your environment file

Windows PowerShell:
```powershell
Copy-Item .env.example .env.local
```

Windows CMD:
```cmd
copy .env.example .env.local
```

macOS / Linux:
```bash
cp .env.example .env.local
```

Fill in .env.local with your own credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY
MIDTRANS_SERVER_KEY=SB-Mid-server-YOUR_SANDBOX_SERVER_KEY
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-YOUR_SANDBOX_CLIENT_KEY
MIDTRANS_IS_PRODUCTION=false
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Never commit .env.local.** SUPABASE_SERVICE_ROLE_KEY and MIDTRANS_SERVER_KEY are server-side secrets. Never expose them in client code or share them publicly.

### 3. Set up Supabase

1. Create a Supabase project.
2. Open **SQL Editor**.
3. Run the complete [supabase/schema.sql](supabase/schema.sql) file.
4. Confirm that the tables and functions are created without errors.

The schema prepares tables, a signup profile trigger, sample plans, RLS, grants, and the fulfillment RPC. If your database already contains data, back it up and review changes before applying the schema.

### 4. Configure authentication URLs

In **Supabase → Authentication → URL Configuration**:
- Site URL: http://localhost:3000
- Allowed Redirect URLs: http://localhost:3000/auth/callback

Add the appropriate domain and callback when deploying.

### 5. Run the app

```bash
npm run dev
```

Open **http://localhost:3000** and start exploring.

## 💸 Try the Sandbox payment flow

Use credentials and simulation methods provided by Midtrans Sandbox — **do not use real money for testing**.

1. Select Sandbox mode in your Midtrans dashboard.
2. Add the Sandbox Server Key and Client Key to .env.local.
3. Keep MIDTRANS_IS_PRODUCTION=false.
4. Set the Payment Notification URL to https://YOUR_PUBLIC_HOST/api/payment/webhook.
5. For localhost, use an HTTPS tunnel so Midtrans can deliver webhooks.
6. Restart the app, sign in, and select a paid plan.
7. Complete checkout using Sandbox test data.
8. After the webhook is processed, check the transaction and plan in the dashboard.

## 🧪 Run checks

```bash
npm test
npx tsc --noEmit
npm run build
```

| Command | Purpose |
| --- | --- |
| npm run dev | Start the development server |
| npm test | Run unit tests |
| npx tsc --noEmit | Check TypeScript |
| npm run build | Create a production build |
| npm run start | Run the production build |

## 🗂️ Project structure

```text
.
├── .github/workflows/   # CI workflow
├── docs/assets/         # Project logo
├── src/
│   ├── app/api/payment/ # Checkout and webhook
│   ├── app/auth/        # Auth callback
│   ├── app/dashboard/   # Dashboard and billing
│   ├── components/      # UI components
│   ├── lib/midtrans/    # Payment and signature logic
│   ├── lib/supabase/    # Supabase clients
│   └── types/
├── supabase/schema.sql  # Database schema and RPC
├── .env.example
├── CONTRIBUTING.md
├── SECURITY.md
└── package.json
```

## 🧩 Current limitations

Honest expectations matter more than impressive-looking badges:

- Payments currently use **one-time checkout** with a 30-day access period — not recurring billing or auto-debit.
- Plans and dashboard features are examples. This starter does not automatically provide every service described in the sample plan copy.
- Automated refunds, proration, tax invoices, usage metering, team management, and a complete billing portal are not included.
- The verified result documented here is one Sandbox transaction. Live/Production payments have not been verified.

## 🚦 Before Production

Do not enable Production keys just because Sandbox succeeded. Complete these checks first:

- [ ] Independent security review of auth, APIs, RLS, RPC, and secret handling.
- [ ] Integration tests against a separate Supabase project and a fresh database.
- [ ] Test duplicate webhooks, out-of-order notifications, retries, and concurrency.
- [ ] Verify all relevant Midtrans transaction states.
- [ ] Add rate limiting, request-size limits, monitoring, and alerting.
- [ ] Prepare refund, dispute, reconciliation, and customer-support processes.
- [ ] Prepare HTTPS, domain, Production callbacks, backups, secret rotation, and a privacy policy.
- [ ] Run a safe Production end-to-end test before accepting customers.

Also read [SECURITY.md](SECURITY.md).

## 🤝 Build with us

Have an idea, found a bug, or want to improve the docs? Contributions are welcome.

1. Fork this repository.
2. Create a branch for your changes.
3. Run relevant tests and checks.
4. Open a Pull Request with a clear explanation.

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before getting started.

## 📄 License

This project is available under the [MIT License](LICENSE). Use it, learn from it, fork it, and build on it in accordance with the license.

---

<div align="center">
  <h3>Less setup. More building. 🚀</h3>
  <p><strong>Start with a solid foundation. Continue with a SaaS idea of your own.</strong></p>
  <sub>Made for developers who want to build, experiment, and learn from a real implementation.</sub>
</div>


</details>


---

<div align="center">
  <h3>Less setup. More building. 🚀</h3>
  <p><strong>Mulai dengan fondasi yang sudah ada. Lanjutkan dengan ide SaaS milikmu.</strong></p>
  <sub>Dibuat untuk developer yang ingin membangun, bereksperimen, dan belajar dari implementasi nyata.</sub>
</div>
