import type {Metadata} from "next";

import {Card, Chip} from "@heroui/react";

import {ArticleContainer, ArticleHeader} from "@/components/article-page";
import {PRIMARY_REGULATIONS, RELATED_REGULATIONS} from "@/data/regulations";

export const metadata: Metadata = {
  title: "Dasar Hukum",
  description:
    "Keputusan Dirjen PSP No. 36/2025 dan 37/2025 serta regulasi terkait tata kelola pupuk bersubsidi.",
};

export default function Page() {
  return (
    <ArticleContainer>
      <ArticleHeader
        eyebrow="Referensi"
        subtitle="Basis pengetahuan ini disusun dari dua Keputusan Direktur Jenderal Prasarana dan Sarana Pertanian, yang merujuk pada sejumlah peraturan terkait."
        title="Dasar Hukum"
      />

      <section>
        <h2 className="text-foreground mb-4 text-lg font-semibold tracking-tight">Sumber Utama</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {PRIMARY_REGULATIONS.map((reg) => (
            <Card key={reg.id} className="ring-accent/20 ring-1">
              <Card.Header className="gap-2">
                <Chip color="accent" size="sm" variant="soft">
                  {reg.date}
                </Chip>
                <Card.Title className="text-base">{reg.title}</Card.Title>
                <Card.Description>{reg.number}</Card.Description>
              </Card.Header>
              <Card.Content>
                <p className="text-muted text-sm">{reg.issuer}</p>
                {reg.note ? <p className="text-foreground/80 mt-2 text-sm">{reg.note}</p> : null}
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-foreground mb-4 text-lg font-semibold tracking-tight">
          Peraturan Terkait
        </h2>
        <div className="border-separator/60 divide-separator/60 divide-y overflow-hidden rounded-2xl border">
          {RELATED_REGULATIONS.map((reg) => (
            <div key={reg.id} className="flex flex-col gap-1 px-4 py-3.5 sm:flex-row sm:gap-4">
              <div className="min-w-0 flex-1">
                <p className="text-foreground text-sm font-medium">{reg.title}</p>
                <p className="text-muted text-xs">{reg.number}</p>
              </div>
              <span className="text-muted shrink-0 text-xs sm:text-right">{reg.issuer}</span>
            </div>
          ))}
        </div>
      </section>
    </ArticleContainer>
  );
}
