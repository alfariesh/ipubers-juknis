import type {PolicyPage} from "./types";

export const POLICY_PAGES: Record<string, PolicyPage> = {
  pendahuluan: {
    slug: "pendahuluan",
    title: "Pendahuluan",
    subtitle:
      "Latar belakang, maksud, tujuan, sasaran, dan ruang lingkup Petunjuk Teknis Pengelolaan Pupuk Bersubsidi TA 2026 (Kepdirjen 36/2025).",
    sections: [
      {
        id: "latar-belakang",
        heading: "Latar Belakang",
        blocks: [
          {
            kind: "paragraph",
            body: "Pupuk berperan vital bagi pertumbuhan tanaman dan ketahanan pangan. Sejak 1969 pemerintah mengalokasikan subsidi pupuk untuk mendorong produktivitas dan menjamin akses pupuk dengan harga terjangkau bagi petani yang membutuhkan, sebagai wujud perlindungan petani sesuai UU No. 19 Tahun 2013.",
          },
          {
            kind: "paragraph",
            body: "Sejak 2025, Perpres No. 6 Tahun 2025 dan Permentan No. 15 Tahun 2025 mengubah pola penyaluran: dari Produsen langsung disalurkan kepada Penerima Pupuk Bersubsidi pada Titik Serah (Pengecer, Gapoktan, Pokdakan, dan Koperasi), lalu ke petani.",
          },
          {
            kind: "callout",
            tone: "info",
            title: "Perkembangan terbaru 2025–2026",
            body: "Masuknya ubi kayu sebagai komoditas penerima; subsidi pupuk ZA untuk tebu rakyat; penurunan HET sebesar 20% (Oktober 2025); dan alokasi pupuk bersubsidi sektor pertanian 2026 sebesar 9.550.000 ton.",
          },
        ],
      },
      {
        id: "maksud-tujuan",
        heading: "Maksud, Tujuan, dan Sasaran",
        blocks: [
          {
            kind: "keyValue",
            pairs: [
              {
                label: "Maksud",
                value:
                  "Agar tata kelola pupuk bersubsidi memenuhi 7 tepat sehingga mendorong peningkatan produksi pertanian.",
              },
              {
                label: "Tujuan",
                value:
                  "Menjabarkan ketentuan pengelolaan pupuk bersubsidi sebagai acuan bagi petugas yang menanganinya.",
              },
              {
                label: "Sasaran",
                value:
                  "Aparat dinas pertanian, petugas pengelolaan, stakeholder terkait, petugas lapangan, Tim Verval, serta petani penerima.",
              },
            ],
          },
          {
            kind: "callout",
            tone: "success",
            title: "7 Tepat",
            body: "Tepat waktu, tepat jumlah, tepat jenis, tepat tempat, tepat mutu, tepat harga, dan tepat sasaran (penerima).",
          },
        ],
      },
      {
        id: "ruang-lingkup",
        heading: "Ruang Lingkup",
        blocks: [
          {
            kind: "list",
            ordered: true,
            items: [
              "Penyusunan kebutuhan dan penetapan alokasi pupuk bersubsidi.",
              "Penyaluran pupuk bersubsidi.",
              "Verifikasi dan validasi penyaluran.",
              "Pembayaran subsidi.",
              "Monitoring dan evaluasi.",
            ],
          },
        ],
      },
    ],
  },

  pengorganisasian: {
    slug: "pengorganisasian",
    title: "Pengorganisasian",
    subtitle: "Tugas dan tanggung jawab pengelolaan pupuk bersubsidi di setiap tingkat pemerintahan.",
    sections: [
      {
        id: "pusat",
        heading: "Tingkat Pusat",
        blocks: [
          {
            kind: "list",
            items: [
              "Koordinasi dengan instansi terkait untuk merumuskan kebijakan.",
              "Menyusun Petunjuk Teknis Pengelolaan Pupuk Bersubsidi.",
              "Menetapkan volume alokasi dan HET tingkat provinsi (setelah Rapat Tingkat Menteri).",
              "Pembinaan, monitoring, evaluasi, serta verifikasi-validasi tingkat nasional secara sampling.",
              "Mengajukan pembayaran subsidi pupuk.",
            ],
          },
        ],
      },
      {
        id: "provinsi",
        heading: "Tingkat Provinsi",
        blocks: [
          {
            kind: "list",
            items: [
              "Koordinasi dengan instansi terkait.",
              "Menyusun petunjuk pelaksanaan yang disesuaikan dengan kondisi setempat.",
              "Menyusun konsep alokasi tingkat kabupaten/kota untuk ditetapkan Kepala Dinas Provinsi.",
              "Pembinaan, monitoring, dan evaluasi pengelolaan pupuk bersubsidi.",
            ],
          },
        ],
      },
      {
        id: "kabupaten-kota",
        heading: "Tingkat Kabupaten/Kota",
        blocks: [
          {
            kind: "list",
            items: [
              "Koordinasi dengan instansi terkait.",
              "Menyusun petunjuk pelaksanaan sesuai kondisi setempat.",
              "Menghimpun dan memverifikasi data petani penerima serta kebutuhan melalui e-RDKK.",
              "Menyusun konsep alokasi tingkat kecamatan untuk ditetapkan Kepala Dinas Kabupaten/Kota.",
              "Pembinaan kepada petugas pupuk bersubsidi tingkat kecamatan.",
            ],
          },
        ],
      },
      {
        id: "tim",
        heading: "Tim Verifikasi-Validasi & Tim Pembina",
        blocks: [
          {
            kind: "table",
            columns: ["Tim", "Ditetapkan oleh", "Jumlah minimal"],
            rows: [
              ["Tim Verval Kecamatan", "Bupati/Walikota", "2 orang per kecamatan"],
              ["Tim Pembina Kabupaten/Kota", "Kepala Dinas Pertanian Kab/Kota", "3 orang"],
              ["Tim Pembina Provinsi", "Kepala Dinas Pertanian Provinsi", "3 orang"],
              ["Tim Verval Pusat", "Kuasa Pengguna Anggaran", "—"],
            ],
            caption: "Jumlah tim dapat ditambah menggunakan dana APBD bila dinilai kurang memadai.",
          },
        ],
      },
    ],
  },

  "kriteria-penerima": {
    slug: "kriteria-penerima",
    title: "Kriteria Penerima",
    subtitle:
      "Siapa yang berhak menerima pupuk bersubsidi: subsektor, komoditas, luas lahan, dan ketentuan lahan Perhutanan Sosial.",
    sections: [
      {
        id: "subsektor",
        heading: "Subsektor & Komoditas",
        blocks: [
          {
            kind: "paragraph",
            body: "Pupuk bersubsidi diperuntukkan bagi petani yang tergabung dalam Kelompok Tani dan terdaftar dalam e-RDKK, untuk usaha tani pada subsektor berikut:",
          },
          {
            kind: "table",
            columns: ["Subsektor", "Komoditas"],
            rows: [
              ["Tanaman Pangan", "Padi, jagung, kedelai, ubi kayu"],
              ["Hortikultura", "Cabai, bawang merah, bawang putih"],
              ["Perkebunan", "Kopi, tebu rakyat, kakao"],
            ],
          },
        ],
      },
      {
        id: "luas-lahan",
        heading: "Luas Lahan",
        blocks: [
          {
            kind: "list",
            items: [
              "Luas lahan yang diusahakan paling luas 2 hektare setiap musim tanam.",
              "Diutamakan petani kecil dengan lahan paling luas 0,5 hektare.",
            ],
          },
        ],
      },
      {
        id: "lmdh",
        heading: "Lahan Perhutanan Sosial (LMDH)",
        blocks: [
          {
            kind: "paragraph",
            body: "Termasuk petani anggota Lembaga Masyarakat Desa Hutan (LMDH) atau nama lain yang tergabung dalam Perhutanan Sosial, sesuai Permen LHK No. 9 Tahun 2021.",
          },
          {
            kind: "callout",
            tone: "info",
            body: "Perlu dilengkapi Persetujuan Pengelolaan Hutan Desa (HD), Hutan Kemasyarakatan (HKm), Hutan Tanaman Rakyat (HTR), atau Persetujuan Kemitraan Kehutanan.",
          },
        ],
      },
      {
        id: "het",
        heading: "Pemberlakuan HET",
        blocks: [
          {
            kind: "paragraph",
            body: "Harga Eceran Tertinggi (HET) pupuk bersubsidi berlaku untuk kondisi: penebusan secara individu; penebusan dan pengambilan langsung di Titik Serah; dan transaksi pembayaran secara tunai.",
          },
        ],
      },
    ],
  },

  "alokasi-het": {
    slug: "alokasi-het",
    title: "Alokasi & HET",
    subtitle:
      "Penetapan alokasi pupuk bersubsidi secara berjenjang, mekanisme realokasi, dan dasar Harga Eceran Tertinggi.",
    sections: [
      {
        id: "penetapan",
        heading: "Penetapan Alokasi Berjenjang",
        blocks: [
          {
            kind: "table",
            columns: ["Tingkat", "Ditetapkan melalui", "Rincian"],
            rows: [
              ["Pusat", "Keputusan Menteri Pertanian", "Jenis pupuk, jumlah, dan provinsi"],
              ["Provinsi", "Keputusan Kepala Dinas Provinsi", "Jenis pupuk, jumlah, dan kabupaten/kota"],
              ["Kabupaten/Kota", "Keputusan Kepala Dinas Kab/Kota", "Jenis pupuk, jumlah, dan kecamatan"],
            ],
            caption: "Alokasi bersumber dari e-RDKK yang terintegrasi dengan SIMLUHTAN.",
          },
        ],
      },
      {
        id: "realokasi",
        heading: "Realokasi",
        blocks: [
          {
            kind: "paragraph",
            body: "Realokasi dimungkinkan apabila terjadi kekurangan atau kelebihan alokasi pada salah satu wilayah, dengan memperhatikan ketersediaan dan kebutuhan pupuk.",
          },
          {
            kind: "table",
            columns: ["Lingkup realokasi", "Ditetapkan oleh"],
            rows: [
              ["Antar provinsi dan antar jenis pupuk", "Direktur Jenderal atas nama Menteri"],
              ["Antar kabupaten/kota dalam 1 provinsi", "Kepala Dinas Provinsi"],
              ["Antar kecamatan dalam 1 kabupaten/kota", "Kepala Dinas Kabupaten/Kota"],
            ],
          },
        ],
      },
      {
        id: "het",
        heading: "Harga Eceran Tertinggi (HET)",
        blocks: [
          {
            kind: "paragraph",
            body: "HET ditetapkan oleh Menteri sebagai harga pupuk bersubsidi yang dibeli sasaran penerima secara tunai dalam kemasan tertentu di Titik Serah. Pada Oktober 2025 HET turun sebesar 20%.",
          },
        ],
      },
    ],
  },

  pelaksanaan: {
    slug: "pelaksanaan",
    title: "Pelaksanaan & Verval",
    subtitle:
      "Penyusunan kebutuhan e-RDKK, penebusan, verifikasi-validasi penyaluran, dan pembayaran subsidi.",
    sections: [
      {
        id: "e-rdkk",
        heading: "Penyusunan Kebutuhan (e-RDKK)",
        blocks: [
          {
            kind: "paragraph",
            body: "Usulan kebutuhan disusun dalam bentuk RDKK mengacu Permentan No. 67 Tahun 2016 dan diinput pada aplikasi e-RDKK oleh tim entri data tingkat kecamatan, lalu diverifikasi-validasi berjenjang dari Koordinator Penyuluh, Kasi, Kabid, hingga divalidasi Kepala Dinas Kabupaten/Kota.",
          },
          {
            kind: "paragraph",
            body: "Data e-RDKK dapat diperbarui pada tahun berjalan untuk: perubahan kebijakan; petani yang belum terdaftar; petani ahli waris; petani penggarap baru; atau penambahan volume sesuai batas dosis rekomendasi setempat.",
          },
        ],
      },
      {
        id: "penebusan",
        heading: "Penebusan",
        blocks: [
          {
            kind: "paragraph",
            body: "Penerima Pupuk Bersubsidi pada Titik Serah wajib menjual pupuk hanya kepada petani yang terdaftar pada e-RDKK, dengan HET secara tunai. Penebusan menggunakan KTP (aplikasi i-Pubers) atau Kartu Perbankan (EDC).",
          },
        ],
      },
      {
        id: "verval",
        heading: "Verifikasi & Validasi Penyaluran",
        blocks: [
          {
            kind: "paragraph",
            body: "Tim Verval Kecamatan memeriksa penyaluran melalui e-Verval. Untuk penebusan menggunakan KTP, pelaporan melalui aplikasi i-Pubers. Dokumen yang diverifikasi antara lain:",
          },
          {
            kind: "list",
            items: [
              "Laporan Bulanan Titik Serah Pupuk Bersubsidi.",
              "Data cetak e-RDKK.",
              "Surat Perjanjian Jual Beli (SPJB) Pelaku Usaha Distribusi dengan Titik Serah.",
              "Berita Acara Serah Terima Barang (BASTB).",
              "Surat Pernyataan Kebenaran Dokumen (SPKD).",
              "Bukti penyaluran dari Titik Serah ke petani dalam bentuk transaksi digital.",
            ],
          },
          {
            kind: "callout",
            tone: "warning",
            body: "Apabila dokumen tidak tersedia atau tidak sesuai, maka tidak diperhitungkan sebagai volume penyaluran. Kebenaran volume penyaluran menjadi tanggung jawab mutlak Titik Serah dan petani yang bersangkutan.",
          },
        ],
      },
      {
        id: "pembayaran",
        heading: "Pembayaran Subsidi",
        blocks: [
          {
            kind: "paragraph",
            body: "Pembayaran subsidi dari Pemerintah kepada BUMN Pupuk melalui Produsen dilakukan setiap bulan berdasarkan hasil sinkronisasi data penyaluran pada sistem e-Verval. Nilai subsidi mengacu pada HPP sementara yang ditetapkan melalui Keputusan Menteri Pertanian, dan dibayarkan setelah audit oleh pihak berwenang.",
          },
        ],
      },
    ],
  },

  monev: {
    slug: "monev",
    title: "Monitoring & Evaluasi",
    subtitle: "Analisis risiko, indikator keberhasilan, dan pengawasan penyaluran pupuk bersubsidi.",
    sections: [
      {
        id: "risiko",
        heading: "Analisis & Pengendalian Risiko",
        blocks: [
          {
            kind: "table",
            columns: ["Pernyataan Risiko", "Penyebab", "Kategori", "Dampak"],
            rows: [
              [
                "Implementasi kebijakan di lapangan belum sepenuhnya mematuhi ketentuan",
                "Peraturan tata kelola dinamis",
                "Kebijakan",
                "Terhambatnya pelaksanaan kegiatan pupuk bersubsidi",
              ],
              [
                "Harga pupuk melebihi HET",
                "Kecurangan pihak Titik Serah",
                "Operasional",
                "Pengaduan atau keluhan dari petani",
              ],
              [
                "Penginputan e-RDKK kurang cermat dan tidak tepat waktu",
                "Keterbatasan kemampuan petugas",
                "Kepatuhan",
                "Data e-RDKK kurang valid",
              ],
              [
                "Dokumen pendukung tagihan kurang lengkap",
                "PIHC kurang tertib memenuhi syarat",
                "Pemangku Kepentingan",
                "Realisasi pembayaran terlambat",
              ],
            ],
          },
        ],
      },
      {
        id: "indikator",
        heading: "Indikator Keberhasilan",
        blocks: [
          {
            kind: "list",
            ordered: true,
            items: [
              "Terfasilitasinya petani dalam menebus pupuk bersubsidi sesuai ketentuan.",
              "Tersalurkannya pupuk bersubsidi kepada petani sesuai kriteria yang ditetapkan.",
            ],
          },
        ],
      },
      {
        id: "pengawasan",
        heading: "Monitoring, Evaluasi & Pengawasan",
        blocks: [
          {
            kind: "paragraph",
            body: "Penyaluran dipantau melalui sistem e-Verval maupun kunjungan langsung ke lapangan. Pengawasan diatur dalam Pedoman Pengawasan Pupuk dan Pestisida. Bila ada pemeriksaan oleh Aparat Penegak Hukum (APH), ditangani Tim Biro Hukum Kementan, Inspektorat Jenderal, Tim pengawasan pupuk di Direktorat Pupuk, dan Tim bagian Hukum Ditjen PSP.",
          },
        ],
      },
    ],
  },
};

export const POLICY_EYEBROW: Record<string, string> = {
  pendahuluan: "Kebijakan & Tata Kelola",
  pengorganisasian: "Kebijakan & Tata Kelola",
  "kriteria-penerima": "Kebijakan & Tata Kelola",
  "alokasi-het": "Kebijakan & Tata Kelola",
  pelaksanaan: "Kebijakan & Tata Kelola",
  monev: "Kebijakan & Tata Kelola",
};
