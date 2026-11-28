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
  <p><strong>🇮🇩 Bahasa Indonesia</strong> · <a href="README.en.md">🇬🇧 Read in English</a></p>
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


---

<div align="center">
  <h3>Less setup. More building. 🚀</h3>
  <p><strong>Mulai dengan fondasi yang sudah ada. Lanjutkan dengan ide SaaS milikmu.</strong></p>
  <sub>Dibuat untuk developer yang ingin membangun, bereksperimen, dan belajar dari implementasi nyata.</sub>
</div>
