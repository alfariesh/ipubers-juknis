import type {GlossaryTerm} from "./types";

export const GLOSSARY_CATEGORIES = [
  {id: "umum", label: "Umum"},
  {id: "kelembagaan", label: "Kelembagaan"},
  {id: "aplikasi", label: "Aplikasi & Sistem"},
  {id: "perbankan", label: "Perbankan"},
  {id: "dokumen", label: "Dokumen"},
] as const;

export const GLOSSARY: readonly GlossaryTerm[] = [
  {
    id: "pupuk-bersubsidi",
    term: "Pupuk Bersubsidi",
    definition:
      "Pupuk yang pengadaan dan penyalurannya mendapat subsidi dari Pemerintah untuk kebutuhan Petani dan Pembudi daya Ikan, dilaksanakan atas dasar program Pemerintah di sektor pertanian dan perikanan.",
    source: "kepdirjen-36",
    category: "umum",
  },
  {
    id: "petani",
    term: "Petani",
    definition:
      "Warga negara Indonesia perseorangan dan/atau beserta keluarganya yang melakukan usaha tani di bidang tanaman pangan, hortikultura, perkebunan, dan/atau peternakan.",
    source: "kepdirjen-36",
    category: "umum",
  },
  {
    id: "pembudidaya-ikan",
    term: "Pembudi daya Ikan",
    definition:
      "Setiap orang yang mata pencahariannya melakukan pembudidayaan ikan air tawar, ikan air payau, dan ikan air laut.",
    source: "kepdirjen-36",
    category: "umum",
  },
  {
    id: "kelompok-tani",
    term: "Kelompok Tani",
    abbr: "Poktan",
    definition:
      "Kumpulan Petani/peternak/pekebun yang dibentuk atas dasar kesamaan kepentingan, kondisi lingkungan sosial-ekonomi-sumber daya, kesamaan komoditas, dan keakraban untuk mengembangkan usaha anggota.",
    source: "kepdirjen-36",
    category: "kelembagaan",
    aliases: ["Poktan"],
  },
  {
    id: "gapoktan",
    term: "Gabungan Kelompok Tani",
    abbr: "Gapoktan",
    definition:
      "Kelembagaan pertanian yang dibentuk dari kumpulan kelompok tani yang bekerja sama untuk meningkatkan skala ekonomi dan efisiensi usaha.",
    source: "kepdirjen-36",
    category: "kelembagaan",
    aliases: ["Gapoktan"],
  },
  {
    id: "pokdakan",
    term: "Kelompok Pembudi daya Ikan",
    abbr: "Pokdakan",
    definition:
      "Kelompok usaha di bidang pembudidayaan ikan sejenis beranggotakan minimal 10 orang Pembudi daya Ikan.",
    source: "kepdirjen-36",
    category: "kelembagaan",
    aliases: ["Pokdakan"],
  },
  {
    id: "titik-serah",
    term: "Titik Serah",
    definition:
      "Lokasi penerimaan Pupuk Bersubsidi yang dibuktikan dengan berita acara penerimaan. Penerima pada Titik Serah (Pengecer/Gapoktan/Pokdakan/Koperasi) menjadi penyalur resmi kepada petani.",
    source: "kepdirjen-36",
    category: "umum",
  },
  {
    id: "pengecer",
    term: "Pengecer",
    definition:
      "Badan usaha yang kegiatan pokoknya menyalurkan Pupuk Bersubsidi secara langsung kepada Petani dan/atau Pembudi daya Ikan di wilayah tanggung jawabnya.",
    source: "kepdirjen-36",
    category: "kelembagaan",
  },
  {
    id: "produsen",
    term: "Produsen",
    definition:
      "Anak perusahaan BUMN Pupuk yang ditunjuk untuk melaksanakan kegiatan Pengadaan dan Penyaluran Pupuk Bersubsidi.",
    source: "kepdirjen-36",
    category: "kelembagaan",
  },
  {
    id: "pelaku-usaha-distribusi",
    term: "Pelaku Usaha Distribusi",
    definition:
      "Badan usaha distribusi yang bertindak berdasarkan penunjukan untuk dan atas nama Produsen membantu kegiatan penyaluran Pupuk Bersubsidi.",
    source: "kepdirjen-36",
    category: "kelembagaan",
  },
  {
    id: "bumn-pupuk",
    term: "BUMN Pupuk",
    definition:
      "Badan usaha milik negara berbentuk persero yang melakukan Pengadaan dan Penyaluran Pupuk Bersubsidi — pelaksana penugasannya adalah PT Pupuk Indonesia (Persero).",
    source: "kepdirjen-36",
    category: "kelembagaan",
  },
  {
    id: "rdkk",
    term: "Rencana Definitif Kebutuhan Kelompok",
    abbr: "RDKK",
    definition:
      "Rencana kebutuhan sarana produksi dan alat mesin pertanian untuk satu musim/siklus usaha, disusun berdasarkan musyawarah anggota Kelompok Tani, termasuk rencana kebutuhan Pupuk Bersubsidi.",
    source: "kepdirjen-36",
    category: "dokumen",
    aliases: ["RDKK"],
  },
  {
    id: "e-rdkk",
    term: "Elektronik RDKK",
    abbr: "e-RDKK",
    definition:
      "Perangkat dan prosedur elektronik untuk menghimpun dan menetapkan data RDKK Pupuk Bersubsidi. Menjadi dasar penetapan alokasi dan daftar penerima.",
    source: "kepdirjen-36",
    category: "aplikasi",
    aliases: ["eRDKK", "e RDKK"],
  },
  {
    id: "simluhtan",
    term: "Sistem Manajemen Penyuluhan Pertanian",
    abbr: "SIMLUHTAN",
    definition:
      "Sistem informasi penyuluhan pertanian yang menyajikan database kelembagaan penyuluhan, ketenagaan penyuluhan, dan kelembagaan pelaku utama. Terintegrasi dengan e-RDKK.",
    source: "kepdirjen-36",
    category: "aplikasi",
    aliases: ["SIMLUHTAN"],
  },
  {
    id: "i-pubers",
    term: "i-Pubers",
    definition:
      "Aplikasi yang digunakan di Titik Serah untuk menginput data penyaluran pupuk bersubsidi secara digital, terintegrasi dengan data petani penerima pada aplikasi e-RDKK.",
    source: "kepdirjen-37",
    category: "aplikasi",
    aliases: ["iPubers", "i Pubers"],
  },
  {
    id: "e-verval",
    term: "Sistem Elektronik Verifikasi dan Validasi",
    abbr: "e-Verval",
    definition:
      "Sistem informasi pelaporan hasil verifikasi dan validasi penyaluran pupuk bersubsidi.",
    source: "kepdirjen-36",
    category: "aplikasi",
    aliases: ["eVerval", "Verval"],
  },
  {
    id: "tim-verval",
    term: "Tim Verval",
    definition:
      "Tim verifikasi dan validasi di tingkat Kecamatan dan Pusat. Tim Verval Kecamatan ditetapkan Bupati/Walikota dan dilaksanakan oleh perangkat daerah urusan Pertanian.",
    source: "kepdirjen-36",
    category: "kelembagaan",
  },
  {
    id: "het",
    term: "Harga Eceran Tertinggi",
    abbr: "HET",
    definition:
      "Harga Pupuk Bersubsidi yang ditetapkan oleh Menteri untuk dibeli sasaran penerima secara tunai dalam kemasan tertentu di Titik Serah.",
    source: "kepdirjen-36",
    category: "umum",
    aliases: ["HET"],
  },
  {
    id: "alokasi",
    term: "Alokasi",
    definition:
      "Jumlah pupuk bersubsidi yang ditetapkan untuk suatu wilayah, jenis, dan waktu sebagai dasar pengadaan dan penyaluran.",
    source: "kepdirjen-36",
    category: "umum",
  },
  {
    id: "realokasi",
    term: "Realokasi",
    definition: "Pengalokasian kembali sejumlah pupuk bersubsidi antar wilayah, waktu, dan jenis pupuk.",
    source: "kepdirjen-36",
    category: "umum",
  },
  {
    id: "kartu-perbankan",
    term: "Kartu Perbankan",
    definition:
      "Sarana akses layanan perbankan berbentuk fisik atau elektronik/digital yang berfungsi sebagai alat transaksi penebusan pupuk bersubsidi di Titik Serah (dikenal sebagai Kartu Tani).",
    source: "kepdirjen-36",
    category: "perbankan",
    aliases: ["Kartu Tani"],
  },
  {
    id: "edc",
    term: "Electronic Data Capture",
    abbr: "EDC",
    definition:
      "Mesin penyedia transaksi penebusan pupuk bersubsidi dengan cara memasukkan atau menggesek Kartu Perbankan di Titik Serah.",
    source: "kepdirjen-36",
    category: "perbankan",
    aliases: ["EDC"],
  },
  {
    id: "e-wallet",
    term: "E-Wallet",
    definition:
      "Pencatatan virtual yang dipasang pada setiap rekening secara unik untuk menampung saldo besaran/kuota bantuan pemerintah yang disalurkan kepada penerima secara spesifik, terpisah dari saldo rekening.",
    source: "kepdirjen-37",
    category: "perbankan",
  },
  {
    id: "cdd",
    term: "Customer Due Diligence",
    abbr: "CDD",
    definition:
      "Kegiatan identifikasi, verifikasi, dan pemantauan oleh Bank untuk memastikan transaksi sesuai dengan profil, karakteristik, dan/atau pola transaksi calon nasabah atau nasabah.",
    source: "kepdirjen-37",
    category: "perbankan",
    aliases: ["CDD"],
  },
  {
    id: "kyc",
    term: "Know Your Customer",
    abbr: "KYC",
    definition:
      "Kebijakan yang diterapkan instansi jasa keuangan atau bank untuk mengetahui identitas dan mengawasi aktivitas transaksi nasabah.",
    source: "kepdirjen-37",
    category: "perbankan",
    aliases: ["KYC"],
  },
  {
    id: "laku-pandai",
    term: "Laku Pandai",
    definition:
      "Layanan Keuangan Tanpa Kantor Dalam Rangka Keuangan Inklusif — penyediaan layanan perbankan/keuangan yang dilakukan tidak melalui jaringan kantor, namun melalui kerja sama pihak lain dengan dukungan teknologi informasi.",
    source: "kepdirjen-37",
    category: "perbankan",
  },
  {
    id: "spjb",
    term: "Surat Perjanjian Jual Beli",
    abbr: "SPJB",
    definition:
      "Perjanjian jual beli antara Pelaku Usaha Distribusi dengan Penerima Pupuk Bersubsidi pada Titik Serah; salah satu dokumen verifikasi penyaluran.",
    source: "kepdirjen-36",
    category: "dokumen",
    aliases: ["SPJB"],
  },
  {
    id: "bastb",
    term: "Berita Acara Serah Terima Barang",
    abbr: "BASTB",
    definition:
      "Berita acara serah terima barang antara Pelaku Usaha Distribusi dengan Penerima Pupuk Bersubsidi pada Titik Serah.",
    source: "kepdirjen-36",
    category: "dokumen",
    aliases: ["BASTB"],
  },
  {
    id: "spkd",
    term: "Surat Pernyataan Kebenaran Dokumen",
    abbr: "SPKD",
    definition:
      "Surat pernyataan yang menjamin kebenaran dokumen penyaluran, menjadi salah satu syarat verifikasi dan validasi.",
    source: "kepdirjen-36",
    category: "dokumen",
    aliases: ["SPKD"],
  },
];
