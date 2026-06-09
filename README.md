# Puber 2026 — Basis Pengetahuan Pupuk Bersubsidi

Knowledge base web untuk **Pengelolaan dan Penyaluran Pupuk Bersubsidi Tahun Anggaran 2026**, disusun dari dua Keputusan Dirjen PSP Kementerian Pertanian:

- **Kepdirjen No. 36/2025** — Juknis Pengelolaan Pupuk Bersubsidi TA 2026
- **Kepdirjen No. 37/2025** — Pedoman Penyaluran Pupuk Bersubsidi dari Titik Serah ke Petani

Dibangun dengan **Next.js 16** (App Router) dan **HeroUI Pro**. Sorotan utama: SOP penebusan i-Pubers & Kartu Perbankan, **standar foto (Do & Don't)**, dan penanganan kendala lapangan.

## Mulai

```bash
npm install
npm run dev
```

Aplikasi tersedia di `http://localhost:3004`.

Skrip lain: `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`.

## Struktur halaman

| Kelompok | Rute |
| --- | --- |
| **Mulai** | `/` (beranda), `/perubahan-2026`, `/glosarium` |
| **Penyaluran** (sorotan) | `/penyaluran`, `/penyaluran/i-pubers`, `/penyaluran/standar-foto`, `/penyaluran/kartu-perbankan`, `/penyaluran/kendala` |
| **Kebijakan & Tata Kelola** | `/kebijakan/{pendahuluan,pengorganisasian,kriteria-penerima,alokasi-het,pelaksanaan,monev}` |
| **Referensi** | `/lampiran`, `/lampiran/e-rdkk`, `/format-surat`, `/regulasi` |

Navigasi memakai **top nav** dengan menu dropdown (tanpa sidebar) dan pencarian global **⌘K**.

## Struktur proyek

```
src/
  app/
    layout.tsx               # root html/body (lang="id")
    (app)/
      layout.tsx             # SiteShell: header + footer + Cmd+K
      page.tsx               # landing (hero, stat band, 7 tepat, hub)
      penyaluran/…           # SOP, standar foto, kartu perbankan, kendala
      kebijakan/…            # 6 halaman kebijakan (data-driven)
      lampiran/, glosarium/, format-surat/, regulasi/, perubahan-2026/
  components/                # site-header, site-footer, article-page, content-block,
                             # do-dont-card, sop-stepper, kb-search-dialog, callout, …
  data/                      # navigation, stats, glossary, sop, photo-standards,
                             # troubleshooting, letter-templates, policy-sections,
                             # regulations, search-index, types
```

Konten disimpan sebagai data TypeScript terstruktur (`src/data/*`) dan dirender oleh komponen reusable.

## Catatan

Basis pengetahuan tidak resmi untuk memudahkan pemahaman. Untuk keperluan administratif, rujuk dokumen asli Kepdirjen PSP No. 36/2025 dan No. 37/2025.

## Prasyarat

- Node 20+
- Akses registry `@heroui-pro/react` (HeroUI Pro).
