import type {Metadata} from "next";

import {ArrowRight} from "@gravity-ui/icons";
import {Card} from "@heroui/react";
import Link from "next/link";

import {ArticleContainer, ArticleHeader} from "@/components/article-page";
import {Callout} from "@/components/callout";
import {NAV_GROUPS} from "@/data/navigation";

export const metadata: Metadata = {
  title: "Ringkasan Penyaluran",
  description:
    "Alur penyaluran tertutup dari Produsen ke Titik Serah hingga petani, serta prinsip 7 tepat dan HET.",
};

const ALUR = [
  {label: "Produsen", note: "PT Pupuk Indonesia (Persero)"},
  {label: "Pelaku Usaha Distribusi", note: "Distributor penunjukan"},
  {label: "Titik Serah", note: "Pengecer / Gapoktan / Pokdakan / Koperasi"},
  {label: "Petani", note: "Petani & Pembudidaya Ikan"},
];

const TUJUH_TEPAT = [
  "Tepat Waktu",
  "Tepat Jumlah",
  "Tepat Jenis",
  "Tepat Tempat",
  "Tepat Mutu",
  "Tepat Harga",
  "Tepat Sasaran",
];

export default function Page() {
  const entryItems = NAV_GROUPS.find((g) => g.id === "penyaluran")?.items.filter(
    (item) => item.href !== "/penyaluran",
  );

  return (
    <ArticleContainer width="wide">
      <ArticleHeader
        subtitle="Penyaluran pupuk bersubsidi dilaksanakan secara tertutup: dari Produsen, melalui Pelaku Usaha Distribusi, sampai ke Titik Serah sebagai penyalur resmi kepada petani yang terdaftar di e-RDKK."
        title="Penyaluran Pupuk Bersubsidi ke Petani"
      />

      {/* Alur */}
      <section>
        <h2 className="text-foreground mb-4 text-lg font-semibold tracking-tight">Alur Penyaluran</h2>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch">
          {ALUR.map((node, i) => (
            <div key={node.label} className="flex flex-1 items-center gap-3 lg:flex-col lg:gap-3">
              <Card className="w-full flex-1" variant="secondary">
                <Card.Content className="flex h-full flex-col justify-center p-4 text-center">
                  <span className="text-foreground text-sm font-semibold">{node.label}</span>
                  <span className="text-muted mt-1 text-xs leading-snug">{node.note}</span>
                </Card.Content>
              </Card>
              {i < ALUR.length - 1 ? (
                <ArrowRight className="text-muted size-5 shrink-0 rotate-90 lg:rotate-0" />
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <Callout className="mt-8" tone="info" title="Penyaluran tertutup & HET">
        Penerima Pupuk Bersubsidi pada Titik Serah wajib menjual hanya kepada petani yang terdaftar
        di e-RDKK, dengan Harga Eceran Tertinggi (HET) secara tunai. Bila terjadi pergeseran
        kebutuhan, dapat dilakukan realokasi antar wilayah dan waktu sesuai ketentuan.
      </Callout>

      {/* 7 Tepat */}
      <section className="mt-10">
        <h2 className="text-foreground mb-4 text-lg font-semibold tracking-tight">
          Prinsip 7 Tepat
        </h2>
        <div className="flex flex-wrap gap-2">
          {TUJUH_TEPAT.map((tepat) => (
            <span
              key={tepat}
              className="border-separator/60 bg-surface text-foreground/85 rounded-full border px-3 py-1.5 text-sm"
            >
              {tepat}
            </span>
          ))}
        </div>
      </section>

      {/* Sub-page entry cards */}
      <section className="mt-12">
        <h2 className="text-foreground mb-4 text-lg font-semibold tracking-tight">
          Pelajari Lebih Lanjut
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {entryItems?.map((item) => {
            const Icon = item.icon;

            return (
              <Link key={item.href} className="group no-underline" href={item.href}>
                <Card className="hover:ring-accent/30 h-full transition hover:ring-1">
                  <Card.Content className="flex items-start gap-3 p-5">
                    <span className="bg-accent/12 text-accent flex size-9 shrink-0 items-center justify-center rounded-xl">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <span className="text-foreground flex items-center gap-2 font-medium">
                        {item.label}
                        {item.badge ? (
                          <span className="bg-accent/15 text-accent rounded-full px-1.5 py-px text-[10px] font-semibold">
                            {item.badge}
                          </span>
                        ) : null}
                      </span>
                      <span className="text-muted mt-1 block text-sm leading-relaxed">
                        {item.description}
                      </span>
                    </div>
                    <ArrowRight className="text-muted ml-auto size-4 shrink-0 transition group-hover:translate-x-0.5" />
                  </Card.Content>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </ArticleContainer>
  );
}
