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

export const STANDALONE_ITEMS: readonly NavItem[] = [] as const;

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
        description: "Alur Produsen → Titik Serah → Petani.",
        icon: NodesRight,
      },
      {
        href: "/penyaluran/i-pubers",
        label: "Penebusan via i-Pubers (KTP)",
        description: "SOP aplikasi i-Pubers di Titik Serah.",
        icon: Smartphone,
      },
      {
        href: "/penyaluran/standar-foto",
        label: "Standar Foto (Do & Don't)",
        description: "Contoh foto KTP & petani yang benar/salah.",
        icon: Camera,
        badge: "Penting",
      },
      {
        href: "/penyaluran/kartu-perbankan",
        label: "Penebusan via Kartu Perbankan",
        description: "SOP EDC dan transaksi Kartu Tani.",
        icon: CreditCard,
      },
      {
        href: "/penyaluran/kendala",
        label: "Kendala & Solusi",
        description: "Beda data, blankspot, dan kasus lapangan.",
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
        href: "/perubahan-2026",
        label: "Perubahan 2026",
        description: "Yang berubah dari tata kelola 2025 → 2026.",
        icon: ArrowRight,
      },
      {
        href: "/kebijakan/kriteria-penerima",
        label: "Kriteria Penerima",
        description: "Komoditas, luas lahan, dan ketentuan LMDH.",
        icon: ListCheck,
      },
      {
        href: "/kebijakan/alokasi-het",
        label: "Alokasi & HET",
        description: "Alokasi berjenjang, realokasi, dan HET.",
        icon: ScalesBalanced,
      },
      {
        href: "/kebijakan/pelaksanaan",
        label: "Pelaksanaan & Verval",
        description: "e-RDKK, penebusan, dan verval subsidi.",
        icon: FileCheck,
      },
      {
        href: "/kebijakan/monev",
        label: "Monitoring & Evaluasi",
        description: "Indikator keberhasilan dan pengawasan.",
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
        description: "Istilah dan singkatan beserta definisinya.",
        icon: BookOpen,
      },
      {
        href: "/lampiran",
        label: "Lampiran",
        description: "Lampiran 1–11 Juknis pupuk bersubsidi.",
        icon: Files,
      },
      {
        href: "/lampiran/e-rdkk",
        label: "Tata Cara e-RDKK",
        description: "Input data e-RDKK dan arti status pengajuan.",
        icon: Database,
      },
      {
        href: "/format-surat",
        label: "Format Surat",
        description: "Template surat kuasa, ahli waris, dan beda data.",
        icon: FileText,
      },
      {
        href: "/regulasi",
        label: "Dasar Hukum",
        description: "Kepdirjen 36/2025 & 37/2025 dan regulasi terkait.",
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
