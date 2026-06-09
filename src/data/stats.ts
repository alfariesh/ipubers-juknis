import type {KpiStat, TepatItem} from "./types";

import {
  Clock,
  Layers,
  MapPin,
  Persons,
  Receipt,
  Sack,
  ScalesBalanced,
  ShieldCheck,
  Sun,
} from "@gravity-ui/icons";

export const KPI_STATS: readonly KpiStat[] = [
  {
    id: "alokasi",
    label: "Alokasi pupuk bersubsidi 2026",
    value: "9,55",
    unit: "juta ton",
    note: "Sektor pertanian (Rakortas 2 Des 2025)",
    icon: Sack,
  },
  {
    id: "nik",
    label: "Petani penerima (NIK)",
    value: "14,1",
    unit: "juta",
    note: "Hasil pendataan eRDKK 2025",
    icon: Persons,
  },
  {
    id: "het",
    label: "Penurunan HET",
    value: "−20%",
    note: "Berlaku sejak Oktober 2025",
    icon: Receipt,
  },
  {
    id: "komoditas",
    label: "Komoditas penerima",
    value: "9",
    note: "Pangan, hortikultura, perkebunan",
    icon: Sun,
  },
];

export const TUJUH_TEPAT: readonly TepatItem[] = [
  {id: "waktu", title: "Tepat Waktu", description: "Tersedia saat dibutuhkan musim tanam.", icon: Clock},
  {id: "jumlah", title: "Tepat Jumlah", description: "Sesuai kebutuhan dalam e-RDKK.", icon: Sack},
  {id: "jenis", title: "Tepat Jenis", description: "Jenis pupuk sesuai komoditas.", icon: Layers},
  {id: "tempat", title: "Tepat Tempat", description: "Tersalur di Titik Serah wilayah petani.", icon: MapPin},
  {id: "mutu", title: "Tepat Mutu", description: "Kualitas pupuk sesuai standar.", icon: ShieldCheck},
  {id: "harga", title: "Tepat Harga", description: "Sesuai HET secara tunai.", icon: ScalesBalanced},
  {id: "sasaran", title: "Tepat Sasaran", description: "Petani terdaftar dan berhak.", icon: Persons},
];
