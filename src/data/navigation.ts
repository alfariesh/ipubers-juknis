import type {NavGroup, NavItem} from "./types";

import {
  ArrowRight,
  Book,
  BookOpen,
  Camera,
  ChartColumn,
  CircleQuestion,
  CreditCard,
  Database,
  FileCheck,
  FileText,
  Files,
  House,
  ListCheck,
  NodesRight,
  Persons,
  ScalesBalanced,
  ShieldCheck,
  Smartphone,
} from "@gravity-ui/icons";

export const HOME_ITEM: NavItem = {
  href: "/",
  label: "Beranda",
  description: "Ringkasan panduan pengelolaan & penyaluran pupuk bersubsidi 2026.",
  icon: House,
};

export const STANDALONE_ITEMS: readonly NavItem[] = [
  {
    href: "/perubahan-2026",
    label: "Perubahan 2026",
    description: "Apa yang berubah pada tata kelola pupuk bersubsidi 2025 → 2026.",
    icon: ArrowRight,
  },
] as const;

export const NAV_GROUPS: readonly NavGroup[] = [
  {
    id: "penyaluran",
    label: "Penyaluran ke Petani",
    tagline: "Proses inti di lapangan: dari Titik Serah ke tangan petani.",
    icon: NodesRight,
    highlight: true,
    items: [
      {
        href: "/penyaluran",
        label: "Ringkasan Penyaluran",
        description: "Alur Produsen → Titik Serah → Petani dan prinsip penyaluran tertutup.",
        icon: NodesRight,
      },
      {
        href: "/penyaluran/i-pubers",
        label: "Penebusan via i-Pubers (KTP)",
        description: "SOP aplikasi i-Pubers untuk Titik Serah dan petani.",
        icon: Smartphone,
      },
      {
        href: "/penyaluran/standar-foto",
        label: "Standar Foto (Do & Don't)",
        description: "Contoh foto KTP & petani yang benar dan salah, plus tips praktis.",
        icon: Camera,
        badge: "Penting",
      },
      {
        href: "/penyaluran/kartu-perbankan",
        label: "Penebusan via Kartu Perbankan",
        description: "SOP mesin EDC dan transaksi Kartu Tani melalui BRILink.",
        icon: CreditCard,
      },
      {
        href: "/penyaluran/kendala",
        label: "Kendala & Solusi",
        description: "Penanganan beda data, petani meninggal, diwakilkan, blankspot, dll.",
        icon: CircleQuestion,
      },
    ],
  },
  {
    id: "kebijakan",
    label: "Kebijakan & Tata Kelola",
    tagline: "Dasar pengelolaan pupuk bersubsidi sesuai Juknis 2026.",
    icon: Book,
    items: [
      {
        href: "/kebijakan/pendahuluan",
        label: "Pendahuluan",
        description: "Latar belakang, maksud, tujuan, sasaran, dan ruang lingkup.",
        icon: Book,
      },
      {
        href: "/kebijakan/pengorganisasian",
        label: "Pengorganisasian",
        description: "Tugas tingkat pusat, provinsi, dan kabupaten/kota.",
        icon: Persons,
      },
      {
        href: "/kebijakan/kriteria-penerima",
        label: "Kriteria Penerima",
        description: "Subsektor, komoditas, luas lahan, dan ketentuan LMDH.",
        icon: ListCheck,
      },
      {
        href: "/kebijakan/alokasi-het",
        label: "Alokasi & HET",
        description: "Penetapan alokasi berjenjang, realokasi, dan Harga Eceran Tertinggi.",
        icon: ScalesBalanced,
      },
      {
        href: "/kebijakan/pelaksanaan",
        label: "Pelaksanaan & Verval",
        description: "e-RDKK, penebusan, verifikasi-validasi, dan pembayaran subsidi.",
        icon: FileCheck,
      },
      {
        href: "/kebijakan/monev",
        label: "Monitoring & Evaluasi",
        description: "Analisis risiko, indikator keberhasilan, dan pengawasan.",
        icon: ChartColumn,
      },
    ],
  },
  {
    id: "referensi",
    label: "Referensi",
    tagline: "Glosarium, lampiran, format surat, dan dasar hukum.",
    icon: Files,
    items: [
      {
        href: "/glosarium",
        label: "Glosarium",
        description: "Daftar istilah dan singkatan penting beserta definisinya.",
        icon: BookOpen,
      },
      {
        href: "/lampiran",
        label: "Lampiran",
        description: "Daftar Lampiran 1–11 Juknis pengelolaan pupuk bersubsidi.",
        icon: Files,
      },
      {
        href: "/lampiran/e-rdkk",
        label: "Tata Cara e-RDKK",
        description: "Cara input data e-RDKK dan arti status pengajuan.",
        icon: Database,
      },
      {
        href: "/format-surat",
        label: "Format Surat",
        description: "Template surat kuasa, ahli waris, beda data, dan blankspot.",
        icon: FileText,
      },
      {
        href: "/regulasi",
        label: "Dasar Hukum",
        description: "Kepdirjen 36/2025 & 37/2025 serta regulasi terkait.",
        icon: ShieldCheck,
      },
    ],
  },
] as const;

/** Flat list of every navigable item, used for route resolution and the sitemap. */
export const ALL_NAV_ITEMS: readonly NavItem[] = [
  HOME_ITEM,
  ...NAV_GROUPS.flatMap((group) => group.items),
  ...STANDALONE_ITEMS,
];

export interface ResolvedRoute {
  item: NavItem;
  group?: NavGroup;
}

/** Resolve the active nav item + its group from a pathname (longest-prefix match). */
export function resolveRoute(pathname: string): ResolvedRoute | undefined {
  const clean = pathname.replace(/\/+$/, "") || "/";

  const exact = ALL_NAV_ITEMS.find((item) => item.href === clean);

  if (exact) {
    const group = NAV_GROUPS.find((g) => g.items.includes(exact));

    return {item: exact, group};
  }

  // Fall back to the longest href that prefixes the pathname.
  const candidates = ALL_NAV_ITEMS.filter(
    (item) => item.href !== "/" && clean.startsWith(`${item.href}/`),
  ).sort((a, b) => b.href.length - a.href.length);

  const match = candidates[0];

  if (!match) return undefined;

  const group = NAV_GROUPS.find((g) => g.items.includes(match));

  return {item: match, group};
}
