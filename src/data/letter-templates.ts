import type {LetterTemplate} from "./types";

export const LETTER_TEMPLATES: readonly LetterTemplate[] = [
  {
    id: "perbedaan-data",
    code: "Format II.1",
    title: "Surat Keterangan Perbedaan Data Penerima",
    purpose:
      "Menerangkan bahwa data pada KTP dan data pada e-RDKK adalah orang yang sama, ketika ditemukan perbedaan penulisan nama, NIK, atau tempat/tanggal lahir.",
    fields: [
      "Identitas sesuai KTP: Nama, NIK, Tempat/Tanggal Lahir, Jenis Kelamin, Nama Kelompok Tani, Alamat",
      "Identitas sesuai e-RDKK: Nama, NIK, Tempat/Tanggal Lahir, Jenis Kelamin, Nama Kelompok Tani",
      "Pernyataan bahwa keduanya orang yang sama",
      "Tanda tangan + stempel Kepala Desa/Lurah/Aparat/Penyuluh",
    ],
    notes: [
      "Dapat dibuat untuk individu maupun kolektif (tabel perbandingan) dalam satu desa/kelompok tani.",
    ],
    source: "kepdirjen-37",
  },
  {
    id: "ahli-waris",
    code: "Format II.2",
    title: "Surat Keterangan Ahli Waris",
    purpose:
      "Digunakan ketika petani penerima yang terdaftar di e-RDKK telah meninggal dunia dan penebusan diwakili ahli waris.",
    fields: [
      "Identitas ahli waris: Nama, Alamat, NIK, No. HP, Nama Kelompok Tani",
      "Identitas petani yang meninggal: Nama, Alamat, NIK, No. HP, Nama Kelompok Tani",
      "Tanggal meninggal (sesuai Surat Keterangan Meninggal/Akta Kematian)",
      "Tanda tangan pembuat pernyataan & Kepala Desa/Lurah (+ stempel)",
      "Saksi 1 (Kepala RT) dan Saksi 2 (anggota keluarga)",
    ],
    source: "kepdirjen-37",
  },
  {
    id: "masih-hidup",
    code: "Format II.3",
    title: "Surat Keterangan Masih Hidup",
    purpose:
      "Digunakan ketika petani masih hidup tetapi keliru tertandai meninggal pada sistem, untuk syarat penebusan.",
    fields: [
      "Identitas pejabat penerbit: Nama, Jabatan, Instansi, Alamat Kantor",
      "Identitas petani: Nama Lengkap, Tempat/Tgl Lahir, NIK, Agama, Status Perkawinan, Pekerjaan, Alamat",
      "Pernyataan bahwa yang bersangkutan masih hidup",
      "Tanda tangan pejabat berwenang / Disdukcapil (+ cap stempel)",
    ],
    source: "kepdirjen-37",
  },
  {
    id: "surat-kuasa",
    code: "Format II.4",
    title: "Surat Kuasa Penebusan (i-Pubers)",
    purpose:
      "Memberi kuasa penebusan kepada anggota keluarga atau pengurus/anggota kelompok karena keterbatasan usia lanjut, kesehatan, atau transportasi.",
    fields: [
      "Identitas pemberi kuasa (anggota kelompok tani) dan penerima kuasa",
      "Alasan: usia lanjut / kesehatan / transportasi (pilih salah satu)",
      "Komoditas dan Kios penebusan",
      "Tabel: Nama Petani, NIK, Komoditas, jumlah penebusan per jenis pupuk (wajib diisi)",
      "Tanda tangan penerima kuasa & pemberi kuasa di atas materai",
      "Diketahui Aparat Pemerintah Daerah (Kades/Lurah/Pejabat berwenang) atau Penyuluh",
    ],
    notes: [
      "Berlaku untuk satu kali transaksi, masa berlaku maksimal 30 hari kalender sejak dibuat.",
      "Dalam satu surat kuasa berkelompok, jumlah NIK pemberi kuasa maksimal 30. Jika melebihi, hanya nomor urut 1–30 yang diakui.",
      "Yang membubuhkan tanda tangan a.n. pemberi kuasa adalah salah satu pemberi kuasa pada tabel.",
    ],
    source: "kepdirjen-37",
  },
  {
    id: "kuasa-penggarap",
    code: "Format II.5",
    title: "Surat Kuasa Pembelian kepada Penggarap",
    purpose:
      "Memberi kuasa pembelian pupuk bersubsidi kepada petani penggarap baru yang menggantikan penggarap/pemilik sebelumnya.",
    fields: [
      "Identitas pemberi kuasa (pemilik lahan/penggarap lama) yang terdaftar di e-RDKK",
      "Identitas penerima kuasa (penggarap baru)",
      "Kios penebusan, berlaku hingga bulan Desember tahun berjalan",
      "Tanda tangan Pihak Pertama & Pihak Kedua",
      "Diketahui Ketua Kelompok Tani, Koordinator Penyuluh, dan Aparat Pemerintah Daerah",
    ],
    source: "kepdirjen-37",
  },
  {
    id: "blankspot",
    code: "Format II.6",
    title: "Surat Pernyataan Titik Serah Blankspot",
    purpose:
      "Menyatakan bahwa lokasi Titik Serah berada di blankspot area sehingga penyaluran memakai KTP dan dilaporkan i-Pubers mode offline.",
    fields: [
      "Identitas Titik Serah: Nama, Kode, Alamat, Nama Pemilik Kios, No. HP",
      "Pernyataan lokasi tidak terjangkau seluruh provider",
      "Tanda tangan + stempel Aparat Pemerintah Daerah (Kades/Lurah/Pejabat) atau Penyuluh",
      "Diketahui Pejabat/Petugas berwenang Dinas Kominfo Kabupaten/Kota",
    ],
    notes: ["Surat di-upload pada aplikasi i-Pubers dan dapat diakses Kementerian Pertanian."],
    source: "kepdirjen-37",
  },
];
