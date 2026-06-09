"use client";

import {ArrowRight, ChevronDown, FileText} from "@gravity-ui/icons";
import {Accordion, Chip} from "@heroui/react";
import Link from "next/link";

import {ArticleContainer, ArticleHeader} from "@/components/article-page";
import {TROUBLESHOOTING} from "@/data/troubleshooting";

export function KendalaView() {
  return (
    <ArticleContainer>
      <ArticleHeader
        eyebrow="Penyaluran ke Petani"
        eyebrowHref="/penyaluran"
        subtitle="Penanganan situasi khusus saat penebusan di Titik Serah — sesuai Pedoman Penyaluran (Kepdirjen 37/2025). Klik tiap kendala untuk melihat langkah dan dokumen yang diperlukan."
        title="Kendala & Cara Mengatasinya"
      />

      <Accordion allowsMultipleExpanded className="flex flex-col gap-3">
        {TROUBLESHOOTING.map((scenario) => (
          <Accordion.Item
            key={scenario.id}
            className="border-separator/60 bg-surface overflow-hidden rounded-2xl border"
            id={scenario.id}
          >
            <Accordion.Heading>
              <Accordion.Trigger className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left">
                <span className="flex min-w-0 flex-col">
                  <span className="text-foreground font-medium">{scenario.problem}</span>
                  <span className="text-muted truncate text-sm">{scenario.summary}</span>
                </span>
                <span className="flex shrink-0 items-center gap-3">
                  {scenario.letterRef ? (
                    <Chip className="hidden sm:inline-flex" color="accent" size="sm" variant="soft">
                      {scenario.letterRef.label}
                    </Chip>
                  ) : null}
                  <Accordion.Indicator>
                    <ChevronDown className="text-muted size-4" />
                  </Accordion.Indicator>
                </span>
              </Accordion.Trigger>
            </Accordion.Heading>
            <Accordion.Panel>
              <div className="border-separator/50 flex flex-col gap-5 border-t px-4 py-4">
                <div>
                  <span className="text-foreground text-sm font-semibold">Langkah</span>
                  <ol className="mt-2 flex flex-col gap-2.5">
                    {scenario.steps.map((step, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="bg-accent/12 text-accent flex size-5 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums">
                          {i + 1}
                        </span>
                        <span className="text-foreground/85 pt-px text-sm leading-relaxed">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                {scenario.requiredDocs ? (
                  <div>
                    <span className="text-foreground text-sm font-semibold">
                      Dokumen yang diperlukan
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {scenario.requiredDocs.map((doc, i) => (
                        <Chip key={i} color="default" size="sm" variant="soft">
                          {doc}
                        </Chip>
                      ))}
                    </div>
                  </div>
                ) : null}

                {scenario.constraints ? (
                  <div className="border-warning/30 bg-warning/5 rounded-xl border px-3 py-2.5">
                    <span className="text-warning text-xs font-semibold">Perhatikan</span>
                    <ul className="mt-1.5 flex flex-col gap-1">
                      {scenario.constraints.map((c, i) => (
                        <li key={i} className="text-foreground/80 flex gap-2 text-sm leading-relaxed">
                          <span className="bg-warning/70 mt-2 size-1 shrink-0 rounded-full" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {scenario.letterRef ? (
                  <Link
                    className="text-accent inline-flex items-center gap-1.5 text-sm font-medium no-underline hover:underline"
                    href={scenario.letterRef.href}
                  >
                    <FileText className="size-4" />
                    Lihat template {scenario.letterRef.label}
                    <ArrowRight className="size-3.5" />
                  </Link>
                ) : null}
              </div>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
    </ArticleContainer>
  );
}
