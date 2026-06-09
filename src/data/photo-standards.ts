import type {PhotoStandard, PhotoTip} from "./types";

import {
  Ban,
  Camera,
  CircleCheck,
  GeoPin,
  HandStop,
  Picture,
  Sun,
  TriangleExclamation,
} from "@gravity-ui/icons";

/**
 * Aturan wajib pengambilan foto pada aplikasi i-Pubers, dari Kepdirjen 37/2025.
 */
export const PHOTO_RULES: readonly string[] = [
  "Foto KTP dan foto petani wajib diambil langsung dari aplikasi i-Pubers, bukan mengunggah foto yang sudah ada di galeri/HP/komputer.",
  "Setiap foto otomatis dilengkapi geotagging (titik lokasi) dan timestamp (waktu) oleh aplikasi.",
  "Pengambilan foto dilakukan di lokasi wilayah kerja Titik Serah.",
  "Jika sinyal bermasalah, foto boleh diambil di titik lokasi lain selama masih dalam satu kecamatan dengan Titik Serah.",
  "Untuk Titik Serah di blankspot area, penyaluran memakai KTP dan dilaporkan via i-Pubers mode offline (perlu Surat Pernyataan blankspot).",
];

export const PHOTO_STANDARDS: readonly PhotoStandard[] = [
  {
    id: "foto-ktp",
    title: "Foto KTP",
    rule: "Seluruh bagian KTP terlihat utuh, jelas, dan terbaca.",
    requirements: [
      "Seluruh kartu terlihat — tidak ada bagian yang terpotong.",
      "NIK dan data terbaca jelas, tidak buram.",
      "Boleh KTP fisik, KTP Digital, atau Biodata Penduduk WNI (bagi yang belum memiliki KTP).",
      "Posisi horizontal maupun vertikal sama-sama diterima selama utuh.",
    ],
    examples: [
      {
        id: "ktp-benar-horizontal",
        verdict: "benar",
        title: "KTP utuh — horizontal",
        reason: "Seluruh kartu terlihat dan seluruh data terbaca jelas.",
        image: "/contoh-foto/ktp-benar-horizontal.png",
      },
      {
        id: "ktp-benar-vertikal",
        verdict: "benar",
        title: "KTP utuh — vertikal",
        reason: "Posisi vertikal tetap diterima selama kartu utuh dan tidak buram.",
        image: "/contoh-foto/ktp-benar-vertikal.png",
      },
      {
        id: "ktp-salah-blur",
        verdict: "salah",
        title: "KTP buram / tidak jelas",
        reason: "NIK dan data tidak terbaca sehingga tidak bisa diverifikasi.",
        image: "/contoh-foto/ktp-salah-blur.png",
      },
      {
        id: "ktp-salah-terpotong",
        verdict: "salah",
        title: "KTP terpotong",
        reason: "Sebagian kartu tidak terlihat; data identitas menjadi tidak lengkap.",
        image: "/contoh-foto/ktp-salah-terpotong.png",
      },
    ],
  },
  {
    id: "foto-petani",
    title: "Foto Petani",
    rule: "Wajah petani terlihat jelas dan dapat dicocokkan dengan KTP.",
    requirements: [
      "Foto setengah badan dengan wajah terlihat jelas.",
      "Orang pada foto dapat diidentifikasi dan sesuai dengan KTP.",
      "Dilengkapi geotagging dan timestamp dari aplikasi i-Pubers.",
      "Diambil langsung saat transaksi, bukan foto lama atau hasil potret layar.",
    ],
    examples: [
      {
        id: "petani-benar-setengah-badan",
        verdict: "benar",
        title: "Foto setengah badan, wajah jelas",
        reason: "Wajah terlihat dan dapat dicocokkan dengan KTP; ada timestamp & lokasi.",
        image: "/contoh-foto/petani-benar-setengah-badan.png",
      },
      {
        id: "petani-salah-tidak-jelas",
        verdict: "salah",
        title: "Foto gelap / siluet",
        reason: "Wajah tidak terlihat sehingga identitas tidak dapat dipastikan.",
        image: "/contoh-foto/petani-salah-tidak-jelas.png",
      },
      {
        id: "petani-salah-tanpa-kepala",
        verdict: "salah",
        title: "Kepala / wajah tidak terlihat",
        reason: "Foto tidak menampilkan wajah, tidak bisa dicocokkan dengan KTP.",
        image: "/contoh-foto/petani-salah-tanpa-kepala.png",
      },
      {
        id: "petani-salah-dipotong-ktp",
        verdict: "salah",
        title: "Foto diambil dari KTP",
        reason: "Memotret pas foto pada KTP tidak sah — petani harus difoto langsung.",
        image: "/contoh-foto/petani-salah-dipotong-ktp.png",
      },
      {
        id: "petani-salah-tanpa-timestamp",
        verdict: "salah",
        title: "Tanpa timestamp",
        reason: "Foto tidak memuat waktu/lokasi, tidak diambil dari aplikasi i-Pubers.",
        image: "/contoh-foto/petani-salah-tanpa-timestamp.png",
      },
    ],
  },
];

/**
 * Tips tambahan (best-practice) di luar yang tertulis eksplisit di pedoman —
 * disusun untuk memperbesar peluang foto lolos verifikasi.
 */
export const PHOTO_TIPS: readonly PhotoTip[] = [
  {
    id: "tip-app",
    tone: "do",
    title: "Ambil dari aplikasi",
    body: "Selalu gunakan kamera dalam i-Pubers agar geotagging dan timestamp otomatis tertanam.",
    icon: Camera,
  },
  {
    id: "tip-light",
    tone: "do",
    title: "Cahaya cukup",
    body: "Foto di tempat terang dan merata. Hindari area gelap atau backlight (membelakangi cahaya).",
    icon: Sun,
  },
  {
    id: "tip-frame",
    tone: "do",
    title: "Isi penuh frame",
    body: "Dekatkan kamera agar KTP atau wajah mengisi sebagian besar bingkai dan mudah dibaca.",
    icon: Picture,
  },
  {
    id: "tip-location",
    tone: "do",
    title: "Foto di lokasi penyaluran",
    body: "Pastikan titik lokasi yang muncul sesuai wilayah kerja Titik Serah.",
    icon: GeoPin,
  },
  {
    id: "tip-glare",
    tone: "dont",
    title: "Hindari pantulan",
    body: "Atur sudut agar tidak ada glare/silau dari lampu atau matahari yang menutupi data KTP.",
    icon: TriangleExclamation,
  },
  {
    id: "tip-gallery",
    tone: "dont",
    title: "Jangan dari galeri",
    body: "Foto lama, screenshot, atau memotret layar HP/komputer lain tidak akan diakui.",
    icon: Ban,
  },
  {
    id: "tip-shake",
    tone: "dont",
    title: "Jangan goyang",
    body: "Tahan HP stabil sampai fokus terkunci agar hasil tidak buram.",
    icon: HandStop,
  },
  {
    id: "tip-verify",
    tone: "do",
    title: "Periksa sebelum simpan",
    body: "Pastikan wajah/data terbaca dan timestamp muncul sebelum menekan Simpan & Cetak.",
    icon: CircleCheck,
  },
];
