"use client";

import {useState} from "react";

import {CreditCard} from "@gravity-ui/icons";
import {Card} from "@heroui/react";
import {Segment} from "@heroui-pro/react";

import {ArticleContainer, ArticleHeader} from "@/components/article-page";
import {Callout} from "@/components/callout";
import {SopStepper} from "@/components/sop-stepper";
import {EDC_VARIANTS, SOP_PERBANKAN} from "@/data/sop";

export function KartuPerbankanView() {
  const [variantId, setVariantId] = useState<string>(EDC_VARIANTS[0]?.id ?? "");
  const variant = EDC_VARIANTS.find((item) => item.id === variantId) ?? EDC_VARIANTS[0];

  return (
    <ArticleContainer>
      <ArticleHeader
        eyebrow="Penyaluran ke Petani"
        eyebrowHref="/penyaluran"
        subtitle="Sebagian wilayah menggunakan Kartu Perbankan (Kartu Tani) dan mesin EDC untuk penebusan. Transaksi dilakukan melalui aplikasi BRILink pada mesin EDC."
        title="Penebusan via Kartu Perbankan"
      />

      {SOP_PERBANKAN.prerequisites ? (
        <Callout title="Sebelum transaksi, pastikan" tone="info">
          <ul className="mt-1 flex flex-col gap-1.5">
            {SOP_PERBANKAN.prerequisites.map((req, i) => (
              <li key={i} className="flex gap-2">
                <span className="bg-accent/60 mt-2 size-1.5 shrink-0 rounded-full" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </Callout>
      ) : null}

      <section className="mt-10">
        <h2 className="text-foreground mb-5 text-xl font-semibold tracking-tight">
          Langkah Penebusan
        </h2>
        <SopStepper flow={SOP_PERBANKAN} />
      </section>

      <section className="mt-12">
        <h2 className="text-foreground text-xl font-semibold tracking-tight">
          Update Aplikasi Mesin EDC
        </h2>
        <p className="text-muted mt-2 text-sm leading-relaxed">
          Cara memperbarui aplikasi berbeda menurut tipe mesin. Pilih tipe EDC Anda.
        </p>

        <div className="relative mt-4">
          <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
            <Segment
              aria-label="Tipe mesin EDC"
              selectedKey={variantId}
              onSelectionChange={(key) => setVariantId(String(key))}
            >
              {EDC_VARIANTS.map((item) => (
                <Segment.Item key={item.id} id={item.id}>
                  {item.label}
                </Segment.Item>
              ))}
            </Segment>
          </div>
          <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l to-transparent sm:hidden" />
        </div>

        <Card className="mt-4" variant="secondary">
          <Card.Content className="p-5">
            <div className="mb-3 flex items-center gap-2">
              <CreditCard className="text-accent size-4" />
              <span className="text-foreground text-sm font-semibold">{variant?.label}</span>
            </div>
            <ol className="flex flex-col gap-2">
              {variant?.steps.map((step, i) => (
                <li key={i} className="text-foreground/85 flex gap-3 text-sm leading-relaxed">
                  <span className="bg-accent/12 text-accent flex size-5 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums">
                    {i + 1}
                  </span>
                  <span className="pt-px">{step}</span>
                </li>
              ))}
            </ol>
          </Card.Content>
        </Card>
      </section>
    </ArticleContainer>
  );
}
