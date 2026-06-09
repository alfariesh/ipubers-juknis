import type {Regulation} from "./types";

/** Dua Keputusan Dirjen PSP yang menjadi sumber utama basis pengetahuan ini. */
export const PRIMARY_REGULATIONS: readonly Regulation[] = [
  {
    id: "kepdirjen-36",
    number: "Kepdirjen PSP No. 36/Kpts/RC.210/B/12/2025",
    title: "Petunjuk Teknis Pengelolaan Pupuk Bersubsidi Tahun Anggaran 2026",
    issuer: "Direktur Jenderal Prasarana dan Sarana Pertanian",
    date: "22 Desember 2025",
    note: "Mulai berlaku 1 Januari 2026.",
  },
  {
    id: "kepdirjen-37",
    number: "Kepdirjen PSP No. 37/Kpts/RC.210/B/12/2025",
    title: "Penyaluran Pupuk Bersubsidi dari Titik Serah ke Petani",
    issuer: "Direktur Jenderal Prasarana dan Sarana Pertanian",
    date: "22 Desember 2025",
    note: "Menggantikan Kepdirjen No. 21/Kpts/RC.210/B/07/2025.",
  },
];

/** Dasar hukum terkait yang menjadi rujukan kedua keputusan di atas. */
export const RELATED_REGULATIONS: readonly Regulation[] = [
  {
    id: "perpres-6-2025",
    number: "Perpres No. 6 Tahun 2025 jo. No. 113 Tahun 2025",
    title: "Tata Kelola Pupuk Bersubsidi",
    issuer: "Presiden Republik Indonesia",
    date: "2025",
  },
  {
    id: "permentan-15-2025",
    number: "Permentan No. 15 Tahun 2025",
    title: "Peraturan Pelaksanaan Perpres No. 6 Tahun 2025 tentang Tata Kelola Pupuk Bersubsidi",
    issuer: "Menteri Pertanian",
    date: "2025",
  },
  {
    id: "uu-19-2013",
    number: "UU No. 19 Tahun 2013",
    title: "Perlindungan dan Pemberdayaan Petani",
    issuer: "Republik Indonesia",
    date: "2013",
  },
  {
    id: "permentan-67-2016",
    number: "Permentan No. 67 Tahun 2016",
    title: "Pembinaan Kelembagaan Petani (acuan penyusunan RDKK)",
    issuer: "Menteri Pertanian",
    date: "2016",
  },
  {
    id: "pmk-68-2016",
    number: "PMK No. 68/PMK.02/2016 jo. No. 47 Tahun 2025",
    title: "Tata Cara Penyediaan, Pencairan, dan Pertanggungjawaban Dana Subsidi Pupuk",
    issuer: "Menteri Keuangan",
    date: "2016 / 2025",
  },
  {
    id: "permen-lhk-9-2021",
    number: "Permen LHK No. 9 Tahun 2021",
    title: "Pengelolaan Perhutanan Sosial (acuan penerima dari LMDH)",
    issuer: "Menteri Lingkungan Hidup dan Kehutanan",
    date: "2021",
  },
  {
    id: "kepmenko-68-2025",
    number: "Kepmenko Pangan No. 68/M.PANGAN/KEP/10/2025",
    title: "Kelompok Kerja Pemantauan dan Evaluasi Kebijakan Pupuk Bersubsidi",
    issuer: "Menteri Koordinator Bidang Pangan",
    date: "29 Oktober 2025",
  },
];
