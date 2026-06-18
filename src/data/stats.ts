import type {KpiStat, TepatItem} from "./types";

import {
  Clock,
  Layers,
  MapPin,
  Persons,
  Sack,
  ScalesBalanced,
  ShieldCheck,
  Sun,
} from "@gravity-ui/icons";

export const KPI_STATS: readonly KpiStat[] = [
  {
    id: "alokasi",
    label: "Alokasi Subsidi Pupuk 2026",
    value: "9,55",
    unit: "juta ton",
    note: "Sektor pertanian (Rakortas 2 Des 2025)",
    icon: Sack,
    chips: [
      {label: "Urea N46%", color: "accent"},
      {label: "NPK", color: "success"},
      {label: "Organik", color: "warning"},
      {label: "NP FK", color: "default"},
    ],
  },
  {
    id: "nik",
    label: "Petani penerima (NIK)",
    value: "14,1",
    unit: "juta",
    note: "Hasil pendataan eRDKK 2025",
    icon: Persons,
    avatarGroup: [
      {name: "Budi Santoso", src: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg"},
      {name: "Siti Rahayu", src: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg"},
      {name: "Ahmad Fauzi", src: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg"},
      {name: "Dewi Lestari", src: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg"},
    ],
  },
  {
    id: "komoditas",
    label: "Komoditas penerima",
    value: "9",
    note: "Pangan, hortikultura, perkebunan",
    icon: Sun,
    chips: [
      {label: "Padi", color: "success"},
      {label: "Jagung", color: "warning"},
      {label: "Kedelai", color: "default"},
    ],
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
