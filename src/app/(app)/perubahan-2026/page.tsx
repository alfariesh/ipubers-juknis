import type {Metadata} from "next";

import {ArrowRight} from "@gravity-ui/icons";
import {Card, Chip} from "@heroui/react";

import {ArticleContainer, ArticleHeader} from "@/components/article-page";

export const metadata: Metadata = {
  title: "Perubahan 2026",
  description:
    "Perubahan tata kelola pupuk bersubsidi 2025 → 2026: pola penyaluran, 7 tepat, komoditas baru, HET, dan alokasi.",
};

type Tone = "Baru" | "Berubah";

const CHANGES: {title: string; tone: Tone; before?: string; after: string}[] = [
  {
    title: "Pola Penyaluran",
    tone: "Berubah",
    before: "Produsen → Distributor (Lini III) → Pengecer (Lini IV) → Petani.",
    after:
      "Produsen → Titik Serah (Pengecer/Gapoktan/Pokdakan/Koperasi) → Petani, sesuai Perpres 6/2025.",
  },
  {
    title: "Azas Tepat",
    tone: "Berubah",
    before: "6 tepat: waktu, jumlah, jenis, tempat, mutu, harga.",
    after: "7 tepat — ditambah tepat sasaran (penerima).",
  },
  {
    title: "Komoditas Ubi Kayu",
    tone: "Baru",
    after: "Ubi kayu masuk sebagai penerima pupuk bersubsidi sejak awal 2025.",
  },
  {
    title: "Subsidi ZA Tebu Rakyat",
    tone: "Baru",
    after: "Subsidi pupuk ZA untuk komoditas tebu rakyat mulai September 2025.",
  },
  {
    title: "Harga Eceran Tertinggi (HET)",
    tone: "Berubah",
    after: "HET turun sebesar 20% mulai Oktober 2025.",
  },
  {
    title: "Pendataan via e-RDKK",
    tone: "Baru",
    after:
      "Pendataan penerima melalui sistem eRDKK (September–Oktober 2025) menghasilkan 14.104.079 NIK penerima pada 2026.",
  },
];

const STATS = [
  {value: "9,55 jt", unit: "ton", label: "Alokasi pupuk bersubsidi sektor pertanian 2026"},
  {value: "14,1 jt", unit: "NIK", label: "Petani penerima hasil pendataan eRDKK"},
  {value: "−20%", unit: "", label: "Penurunan HET sejak Oktober 2025"},
];

export default function Page() {
  return (
    <ArticleContainer width="wide">
      <ArticleHeader
        eyebrow="Mulai"
        subtitle="Ringkasan perubahan tata kelola pupuk bersubsidi menuju Tahun Anggaran 2026 — dari pola penyaluran hingga harga dan komoditas penerima."
        title="Apa yang Berubah pada 2026"
      />

      {/* Stat highlights */}
      <div className="grid gap-4 sm:grid-cols-3">
        {STATS.map((stat) => (
          <Card key={stat.label} variant="secondary">
            <Card.Content className="p-5">
              <div className="text-foreground flex items-baseline gap-1 text-3xl font-semibold tracking-tight tabular-nums">
                {stat.value}
                {stat.unit ? <span className="text-muted text-base font-medium">{stat.unit}</span> : null}
              </div>
              <p className="text-muted mt-2 text-sm leading-relaxed">{stat.label}</p>
            </Card.Content>
          </Card>
        ))}
      </div>

      {/* Changes */}
      <div className="mt-10 flex flex-col gap-4">
        {CHANGES.map((change) => (
          <Card key={change.title}>
            <Card.Content className="p-5">
              <div className="flex items-center gap-2">
                <Chip
                  color={change.tone === "Baru" ? "success" : "accent"}
                  size="sm"
                  variant="soft"
                >
                  {change.tone}
                </Chip>
                <span className="text-foreground font-semibold">{change.title}</span>
              </div>
              {change.before ? (
                <div className="mt-3 grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
                  <p className="text-muted bg-surface-secondary rounded-xl px-3 py-2 text-sm leading-relaxed line-through decoration-danger/40">
                    {change.before}
                  </p>
                  <ArrowRight className="text-muted hidden size-4 justify-self-center sm:block" />
                  <p className="text-foreground border-success/25 bg-success/5 rounded-xl border px-3 py-2 text-sm leading-relaxed">
                    {change.after}
                  </p>
                </div>
              ) : (
                <p className="text-foreground/85 mt-3 text-sm leading-relaxed">{change.after}</p>
              )}
            </Card.Content>
          </Card>
        ))}
      </div>
    </ArticleContainer>
  );
}
