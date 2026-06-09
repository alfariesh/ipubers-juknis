import type {SopFlow, SopVariant} from "./types";

export const SOP_IPUBERS_TITIK_SERAH: SopFlow = {
  id: "ipubers-titik-serah",
  title: "Langkah Titik Serah",
  audience: "titik-serah",
  intro:
    "Tahapan penggunaan aplikasi i-Pubers oleh petugas Titik Serah (Pengecer/Gapoktan/Pokdakan/Koperasi).",
  steps: [
    {
      title: "Unduh aplikasi & izinkan akses",
      description:
        "Unduh i-Pubers dari Google Play Store. Setujui seluruh izin aplikasi: lokasi/GPS, kamera, akses foto/media/file, dan Bluetooth.",
      warning: "Izin lokasi dan kamera wajib aktif agar geotagging dan timestamp foto berfungsi.",
    },
    {
      title: "Masuk (Log In)",
      description: "Login ke aplikasi dengan Kode Pengecer dan Kata Sandi pada kolom yang tersedia.",
    },
    {
      title: "Mulai penyaluran",
      description: 'Pada halaman utama, tekan tombol "Salurkan" untuk memulai input transaksi.',
    },
    {
      title: "Pindai KTP petani",
      description:
        'Tekan "Scan KTP" lalu pindai KTP petani (atau input NIK manual). Bila petani terdaftar di e-RDKK, data petani — nama, NIK, nama kios, dan kecamatan — akan muncul. Pilih petani yang akan ditransaksikan.',
      tips: [
        "Pastikan pengambilan gambar KTP terlihat sepenuhnya.",
        "Bisa juga memasukkan NIK secara manual bila pemindaian sulit.",
      ],
    },
    {
      title: "Input kuantum pupuk",
      description:
        'Akan muncul masing-masing jenis pupuk bersubsidi. Masukkan kuantum/volume pupuk yang dibeli petani per jenis, lalu tekan "Proses".',
    },
    {
      title: "Unggah bukti & tanda tangan",
      description:
        "Nilai rupiah transaksi muncul di layar. Unggah foto KTP petani dan foto petani, minta petani membubuhkan tanda tangan pada aplikasi, lalu pilih metode pembayaran.",
      warning:
        "Foto wajib diambil langsung dari aplikasi (lengkap geotagging & timestamp), bukan dari galeri.",
    },
    {
      title: "Simpan & cetak nota",
      description:
        'Setelah seluruh bukti dokumentasi diunggah, tekan "Simpan dan Cetak". Notifikasi "Penyaluran Berhasil" muncul dan nota penjualan dapat dilihat atau dicetak.',
    },
  ],
};

export const SOP_IPUBERS_PETANI: SopFlow = {
  id: "ipubers-petani",
  title: "Langkah Petani",
  audience: "petani",
  intro: "Apa yang dilakukan petani saat menebus pupuk di Titik Serah.",
  steps: [
    {
      title: "Datang membawa KTP",
      description:
        "Datang ke Titik Serah sesuai lokasi yang ditetapkan dengan membawa KTP atau KTP Digital.",
    },
    {
      title: "Tunjukkan KTP untuk dipindai",
      description:
        "Tunjukkan KTP agar NIK dipindai/diinput oleh petugas Pengecer Resmi untuk mengakses data di e-RDKK.",
    },
    {
      title: "Petugas menginput transaksi",
      description: "Petugas Titik Serah menginput jumlah transaksi penebusan pupuk bersubsidi.",
    },
    {
      title: "Tanda tangani nota",
      description: "Bubuhkan tanda tangan pada nota penjualan di aplikasi i-Pubers.",
    },
    {
      title: "Difoto bersama KTP",
      description:
        "KTP dan petani difoto menggunakan aplikasi i-Pubers (geotagging + timestamp). Foto wajib diambil langsung dari aplikasi — bukan dari galeri — di lokasi wilayah kerja Titik Serah.",
      warning:
        "Jika sinyal bermasalah, foto boleh diambil di titik lain selama masih dalam satu kecamatan dengan Titik Serah.",
    },
    {
      title: "Terima nota",
      description: "Nota penjualan tersimpan digital dan dapat dicetak sewaktu-waktu sesuai keperluan.",
    },
  ],
};

export const SOP_IPUBERS_NOTES: readonly string[] = [
  'Cek stok: tekan "Stok Subsidi" untuk melihat sisa stok per jenis pupuk; data dapat diunduh dalam format XLS atau PDF.',
  'Cek alokasi petani: tekan "Data eRDKK", pilih nama petani untuk melihat volume alokasi, yang sudah tersalur, dan sisa alokasi.',
  'Batalkan transaksi: pada nota, tekan "Lihat" lalu "Batalkan"; akan muncul keterangan "Transaksi Dibatalkan".',
  "Jika stok pupuk di Titik Serah habis, proses input tidak dapat dilanjutkan dan aplikasi menampilkan notifikasi.",
];

export const SOP_PERBANKAN: SopFlow = {
  id: "perbankan-brilink",
  title: "Penebusan via Kartu Perbankan (BRILink)",
  prerequisites: [
    "Petani sudah terdaftar di Kios Pupuk Lengkap (KPL) yang didatangi.",
    "Sisa kuota alokasi petani masih cukup.",
    "Saldo kartu perbankan petani mencukupi.",
  ],
  steps: [
    {
      title: "Perbarui aplikasi mesin EDC",
      description:
        "Titik Serah memperbarui aplikasi pada mesin EDC sesuai tipenya sebelum transaksi penebusan pertama. Lihat langkah per tipe mesin di bawah.",
    },
    {
      title: "Buka menu Program Pemerintah",
      description:
        'Buka aplikasi BRILink → pilih menu "Program Pemerintah" → "Penebusan Pupuk Subsidi".',
    },
    {
      title: "Gesek Kartu Tani petani",
      description: "Gesek atau masukkan Kartu Perbankan (Kartu Tani) milik petani; nomor kartu muncul.",
    },
    {
      title: "Pilih jenis pupuk & komoditas",
      description: "Setelah kartu terbaca, pilih jenis pupuk dan jenis komoditas.",
    },
    {
      title: "Input volume pupuk",
      description:
        'Masukkan jumlah kg pupuk yang dibeli, lalu tekan "Selanjutnya".',
      warning:
        "Volume harus dalam satuan penuh (bilangan bulat) — tidak diperkenankan dalam bentuk desimal.",
    },
    {
      title: "Konfirmasi transaksi",
      description:
        'Periksa konfirmasi: nama petani, nama poktan, komoditas, jenis pupuk, kg pupuk, dan harga (konversi dari HET yang berlaku). Tekan "Kirim".',
    },
    {
      title: "Input PIN & cetak struk",
      description:
        'Petani memasukkan PIN lalu tekan "Enter". Jika transaksi sukses, tekan Printer untuk cetak struk atau kirim bukti transaksi ke email/SMS.',
    },
  ],
};

export const EDC_VARIANTS: readonly SopVariant[] = [
  {
    id: "mpos",
    label: "EDC Mpos",
    steps: [
      "Saat pertama kali menggunakan EDC Mpos untuk transaksi penebusan, lakukan update versi aplikasi.",
    ],
  },
  {
    id: "pax",
    label: "EDC Pax",
    steps: [
      'Pilih aplikasi "Paxstore Lite".',
      'Pada tampilan awal, pilih aplikasi "BRILink Mobile" lalu klik "Update".',
    ],
  },
  {
    id: "verifone",
    label: "EDC Verifone",
    steps: [
      "Buka aplikasi Verifone pada menu Market.",
      'Pilih "BRILink Mobile" lalu klik "Update"; tunggu hingga proses update berhasil.',
    ],
  },
  {
    id: "ingenico",
    label: "EDC Ingenico",
    steps: [
      "Dari Home Screen, gulir layar ke bawah dan pastikan EDC terkoneksi internet.",
      'Tekan tombol Power → menu "Service" → "TEM Call" → "Call Server".',
      "Pastikan muncul centang pada Connecting, Downloading, dan Installing.",
    ],
  },
  {
    id: "sunmi",
    label: "EDC Sunmi",
    steps: [
      'Dari Home Screen pilih menu "App Store", lalu aktifkan "Auto Update".',
      'Klik tombol "Retry"; versi aplikasi akan otomatis ter-update.',
    ],
  },
];
