<!-- Project logo -->
<div align="center">
<img src="docs/assets/saas-starter-logo.svg" alt="Logo SaaS Starter Midtrans" width="620">

### Starter kit SaaS dengan Next.js, Supabase, PostgreSQL, dan Midtrans Snap.

<p><a href="https://saas-starter-midtrans.vercel.app/"><strong>🌐 Live Demo</strong></a> · <a href="https://github.com/Bagaas-ind/Saas-starter-midtrans/issues">🐛 Laporkan Bug</a> · <a href="https://github.com/Bagaas-ind/Saas-starter-midtrans/pulls">🤝 Kontribusi</a></p>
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

**Bahasa:** 🇮🇩 Indonesia · [🇬🇧 English](README.en.md)
</div>

---

## 📌 Tentang Proyek

**SaaS Starter — Midtrans** adalah fondasi aplikasi SaaS berbasis langganan yang menggabungkan autentikasi, dashboard pengguna, contoh paket Free/Pro/Enterprise, checkout Midtrans Snap, webhook pembayaran, dan pengelolaan entitlement melalui Supabase PostgreSQL.

Repository ini adalah starter kit untuk di-fork dan dikembangkan, bukan layanan SaaS siap pakai untuk langsung melayani pelanggan.

## ✅ Status dan hasil pengujian

**MVP untuk demonstrasi dan Midtrans Sandbox telah melewati pengujian end-to-end oleh maintainer.** Pada 28 November 2026, satu pembayaran Pro Builder sebesar Rp149.000 mencapai status Midtrans `settlement`, memperbarui akun menjadi Pro/Active, membuka contoh fitur Pro Analytics, dan muncul sebagai Paid di Transaction History.

| Area | Status |
| --- | --- |
| Registrasi/login dan dashboard terlindungi | ✅ Berjalan pada demo |
| Pembuatan checkout Midtrans Snap | ✅ Diuji di Sandbox |
| Verifikasi signature webhook | ✅ Diimplementasikan |
| Validasi nominal dan mata uang IDR | ✅ Diimplementasikan pada database RPC |
| Atomic fulfillment, row locking, dan deduplikasi event | ✅ Diimplementasikan |
| Subscription 30 hari setelah pembayaran valid | ✅ Terverifikasi dengan settlement Sandbox |
| Riwayat transaksi dan contoh gated feature | ✅ Terverifikasi pada dashboard |
| Pembayaran live/Production | ⏳ Belum diuji |

> **Penting:** “Sandbox Verified” bukan berarti production-ready. Verifikasi yang berhasil mencakup satu alur pembayaran Sandbox. Audit keamanan, pengujian integrasi/concurrency, dan pemeriksaan konfigurasi pada lingkungan milikmu tetap wajib sebelum menerima pembayaran sungguhan.

## ✨ Fitur

- 🔐 **Autentikasi** — registrasi, login, dan session menggunakan Supabase Auth.
- 📊 **Dashboard** — paket aktif dan riwayat transaksi untuk pengguna yang login.
- 💳 **Midtrans Snap** — membuat order paket berbayar menggunakan harga dari database.
- 🔔 **Webhook terverifikasi** — memeriksa signature notifikasi; redirect browser bukan bukti pembayaran.
- ⚛️ **Atomic fulfillment** — RPC PostgreSQL memvalidasi nominal/currency, mengunci transaksi dan profil, serta mencatat event unik untuk mencegah entitlement ganda.
- 🗓️ **Akses 30 hari** — settlement/capture valid mengaktifkan paket 30 hari; renewal paket sama menambah durasi dari akhir periode aktif.
- 🧾 **Transaction history** — order ID, paket, nominal, metode, status, dan tanggal.
- 🔒 **Database access control** — RLS membatasi data profil/transaksi per pengguna; role browser tidak dapat membaca event webhook.
- 🧪 **CI** — GitHub Actions menjalankan unit tests, TypeScript check, dan production build.

### Batasan saat ini

- Pembayaran yang tersedia adalah **one-time checkout dengan akses 30 hari**, bukan recurring/auto-debit billing.
- Paket dan fitur dashboard adalah contoh; starter ini tidak otomatis menyediakan seluruh layanan pada deskripsi paket.
- Refund otomatis, prorata, invoice pajak, usage metering, manajemen tim, dan billing portal lengkap belum tersedia.
- Demo publik dapat menggunakan konfigurasi Sandbox. Untuk deployment sendiri, gunakan akun, kredensial, dan database milikmu.

## 🧰 Teknologi

| Teknologi | Kegunaan |
| --- | --- |
| Next.js 15 + React 19 | Framework dan UI |
| TypeScript + Tailwind CSS | Type safety dan styling |
| Supabase Auth | Autentikasi |
| Supabase PostgreSQL | Database, RLS, dan RPC |
| Midtrans Snap | Checkout dan notifikasi pembayaran |
| Zod | Validasi input/environment |
| Vitest | Unit tests |

## 🚀 Menjalankan secara lokal

**Persyaratan:** Node.js 22+, npm, Git, project Supabase, dan akun Midtrans Sandbox untuk menguji pembayaran.

### 1. Clone dan install

```bash
git clone https://github.com/Bagaas-ind/Saas-starter-midtrans.git
cd Saas-starter-midtrans
npm install
```

### 2. Buat environment file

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

Isi `.env.local` dengan kredensial project milikmu:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY
MIDTRANS_SERVER_KEY=SB-Mid-server-YOUR_SANDBOX_SERVER_KEY
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-YOUR_SANDBOX_CLIENT_KEY
MIDTRANS_IS_PRODUCTION=false
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Jangan commit `.env.local`. Jangan pernah mengekspos `SUPABASE_SERVICE_ROLE_KEY` atau `MIDTRANS_SERVER_KEY` ke browser/GitHub.

### 3. Siapkan Supabase

1. Buat project Supabase dan buka **SQL Editor**.
2. Jalankan seluruh isi [`supabase/schema.sql`](supabase/schema.sql).
3. Pastikan tabel `plans`, `profiles`, `transactions`, dan `webhook_events` berhasil dibuat.
4. Pastikan SQL selesai tanpa error.

Schema menyiapkan tabel, trigger profil saat signup, paket awal, RLS, grants untuk role aplikasi, dan RPC fulfillment. Jika database sudah berisi tabel/data, backup dan tinjau perubahan sebelum menjalankan schema.

### 4. Konfigurasi autentikasi

Di **Supabase → Authentication → URL Configuration**:
- Site URL: `http://localhost:3000`
- Allowed Redirect URLs: tambahkan `http://localhost:3000/auth/callback`

Untuk deployment, tambahkan domain production dan callback URL yang sesuai.

### 5. Jalankan aplikasi

```bash
npm run dev
```

Buka http://localhost:3000.

## 💸 Pengujian Midtrans Sandbox

**Jangan gunakan data pembayaran atau uang sungguhan untuk pengujian.**

1. Pilih lingkungan **Sandbox** pada dashboard Midtrans.
2. Masukkan Sandbox Server Key dan Client Key ke `.env.local`.
3. Pastikan `MIDTRANS_IS_PRODUCTION=false`.
4. Atur Payment Notification URL ke `https://YOUR_PUBLIC_HOST/api/payment/webhook`.
5. Untuk localhost, gunakan HTTPS tunnel karena Midtrans tidak dapat mengirim webhook ke `localhost`.
6. Restart aplikasi, daftar/login, lalu pilih paket Pro atau Enterprise.
7. Selesaikan checkout dengan metode dan data simulasi Midtrans Sandbox.
8. Tunggu notifikasi server dan periksa status transaksi serta paket di dashboard.

### Alur pembayaran

```text
Pilih paket
   |
POST /api/payment/create
   |  Verifikasi user, baca harga DB, buat Snap order
   v
Midtrans Snap Checkout
   |
POST /api/payment/webhook
   |  Validasi payload + signature, IDR, dan nominal
   v
fulfill_midtrans_transaction (PostgreSQL RPC)
   |  Lock order/profile, deduplikasi event,
   |  update status, grant entitlement satu kali
   v
Dashboard: subscription + transaction history
```

Status pembayaran ditentukan oleh notifikasi server Midtrans dengan signature valid, bukan redirect browser. Jika pemrosesan webhook gagal, endpoint mengembalikan non-2xx agar Midtrans dapat mencoba kembali.

## 🧪 Pemeriksaan lokal

```bash
npm test
npx tsc --noEmit
npm run build
```

| Perintah | Kegunaan |
| --- | --- |
| `npm run dev` | Development server |
| `npm test` | Unit tests |
| `npx tsc --noEmit` | TypeScript check |
| `npm run build` | Production build |
| `npm run start` | Menjalankan production build |

## 📁 Struktur proyek

```text
.
├── .github/workflows/  # CI
├── docs/assets/        # Logo
├── src/
│   ├── app/api/payment/ # Checkout dan webhook
│   ├── app/auth/        # Auth callback
│   ├── app/dashboard/   # Dashboard dan billing
│   ├── components/
│   ├── lib/midtrans/    # Payment logic dan signature
│   ├── lib/supabase/    # Supabase clients
│   └── types/
├── supabase/schema.sql
├── .env.example
├── CONTRIBUTING.md
├── SECURITY.md
└── package.json
```

## 🔐 Checklist sebelum Production

Aplikasi **belum boleh dianggap siap memproses pembayaran live** hanya karena pengujian Sandbox berhasil. Sebelum mengaktifkan Production key, selesaikan setidaknya:

- [ ] Audit keamanan independen untuk auth, API, RLS, RPC, dan secret handling.
- [ ] Integration test pada project Supabase terpisah, termasuk role/grant dan setup database kosong.
- [ ] Uji webhook duplikat, notifikasi tidak berurutan, retry, dan concurrency.
- [ ] Verifikasi seluruh status Midtrans: capture/fraud, settlement, deny, cancel, dan expire.
- [ ] Tambahkan rate limiting, request-size limits, monitoring, dan alerting.
- [ ] Uji refund, dispute, rekonsiliasi transaksi, dan prosedur customer support.
- [ ] Siapkan HTTPS/domain/callback Production, backup, rotasi secret, dan privacy policy.
- [ ] Lakukan end-to-end test aman dengan akun Midtrans Production sebelum menerima pelanggan.

Baca [SECURITY.md](SECURITY.md). Jangan pernah membagikan key atau data pembayaran pelanggan.

## 🤝 Kontribusi

Bug fix, test, dokumentasi, aksesibilitas, dan peningkatan keamanan sangat diterima. Baca [CONTRIBUTING.md](CONTRIBUTING.md) sebelum berkontribusi.

## 📄 Lisensi

[MIT License](LICENSE).

---

<div align="center">

**Mulai dari fondasi ini, lalu bangun produk SaaS milikmu sendiri.** ⚡

<sub>Disediakan apa adanya tanpa jaminan. Tinjau, amankan, dan uji aplikasi sebelum digunakan dengan pelanggan sungguhan.</sub>
</div>
