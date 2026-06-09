import Link from "next/link";

import {HOME_ITEM, NAV_GROUPS, STANDALONE_ITEMS} from "../data/navigation";

import {BrandMark} from "./brand-mark";

export function SiteFooter() {
  return (
    <footer className="border-separator/60 bg-surface-secondary/40 mt-16 border-t">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="flex flex-col gap-3">
            <Link className="flex items-center gap-2.5 no-underline" href="/">
              <BrandMark />
              <span className="text-foreground text-sm font-semibold">Puber 2026</span>
            </Link>
            <p className="text-muted max-w-xs text-sm leading-relaxed">
              Basis pengetahuan pengelolaan dan penyaluran pupuk bersubsidi Tahun Anggaran 2026,
              disusun dari Juknis dan Pedoman Penyaluran Ditjen PSP Kementerian Pertanian.
            </p>
          </div>

          {NAV_GROUPS.map((group) => (
            <nav key={group.id} aria-label={group.label} className="flex flex-col gap-3">
              <span className="text-foreground text-sm font-semibold">{group.label}</span>
              <ul className="flex flex-col gap-2">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      className="text-muted hover:text-foreground text-sm no-underline"
                      href={item.href}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="border-separator/60 mt-10 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted text-xs leading-relaxed">
            Sumber: Kepdirjen PSP No. 36/2025 (Juknis Pengelolaan) &amp; No. 37/2025 (Pedoman
            Penyaluran). Basis pengetahuan tidak resmi untuk memudahkan pemahaman; rujuk dokumen asli
            untuk keperluan administratif.
          </p>
          <div className="flex shrink-0 gap-4">
            <Link className="text-muted hover:text-foreground text-xs no-underline" href={HOME_ITEM.href}>
              Beranda
            </Link>
            {STANDALONE_ITEMS.map((item) => (
              <Link
                key={item.href}
                className="text-muted hover:text-foreground text-xs no-underline"
                href={item.href}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
