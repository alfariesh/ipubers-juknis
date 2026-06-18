import Image from "next/image";
import Link from "next/link";

import {NAV_GROUPS} from "../data/navigation";

import {Container} from "./container";

export function SiteFooter() {
  return (
    <footer className="border-separator/60 bg-surface-secondary/40 mt-16 border-t">
      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          {/* Brand — row on mobile, column on desktop */}
          <div className="flex flex-col gap-3">
            <Link className="no-underline shrink-0" href="/">
              <Image
                alt="iPubers"
                className="h-8 w-auto"
                height={32}
                src="/iPubers Logo.svg"
                unoptimized
                width={104}
              />
            </Link>
            <div className="flex flex-col gap-2 lg:gap-3">
              <p className="text-muted max-w-xs text-sm leading-relaxed">
                Basis pengetahuan pengelolaan dan penyaluran pupuk bersubsidi Tahun Anggaran 2026,
                disusun dari Juknis dan Pedoman Penyaluran Ditjen PSP Kementerian Pertanian.
              </p>
              <a
                className="border-separator bg-surface text-foreground hover:bg-surface-secondary inline-flex w-fit items-center gap-2.5 rounded-full border px-3.5 py-2 no-underline transition-colors"
                href="https://play.google.com/store/apps/details?id=gov.kementan.psp&hl=id"
                rel="noopener noreferrer"
                target="_blank"
              >
                <Image alt="" aria-hidden className="size-5 shrink-0" height={20} src="/Google_Play_2016_icon.svg" unoptimized width={20} />
                <div className="flex flex-col leading-none">
                  <span className="text-muted text-[9px] uppercase tracking-wide">Unduh di</span>
                  <span className="text-foreground text-sm font-medium">Google Play</span>
                </div>
              </a>
            </div>
          </div>

          {/* Nav — 2-col on mobile (3rd wraps under col 1), 3-col on desktop */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-3 lg:grid-cols-3">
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
        </div>

        <div className="border-separator/60 mt-10 flex items-start justify-between border-t pt-6">
          <p className="text-muted max-w-2xl text-xs leading-relaxed">
            Sumber: Kepdirjen PSP No. 36/2025 (Juknis Pengelolaan) &amp; No. 37/2025 (Pedoman
            Penyaluran). Basis pengetahuan tidak resmi untuk memudahkan pemahaman; rujuk dokumen asli
            untuk keperluan administratif.
          </p>
        </div>
      </Container>
    </footer>
  );
}
