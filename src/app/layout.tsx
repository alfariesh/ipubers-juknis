import type {Metadata} from "next";
import type {ReactNode} from "react";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Puber 2026 — Panduan Pengelolaan & Penyaluran Pupuk Bersubsidi",
    template: "%s · Puber 2026",
  },
  description:
    "Basis pengetahuan pengelolaan dan penyaluran pupuk bersubsidi Tahun Anggaran 2026: SOP i-Pubers, standar foto, kendala lapangan, kebijakan, dan referensi.",
};

export default function RootLayout({children}: {children: ReactNode}) {
  return (
    <html suppressHydrationWarning className="bg-background text-foreground" lang="id">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
