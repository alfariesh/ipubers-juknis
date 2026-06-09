"use client";

import {Camera} from "@gravity-ui/icons";
import {Card} from "@heroui/react";
import {Segment} from "@heroui-pro/react";
import Link from "next/link";
import {useState} from "react";

import {ArticleContainer, ArticleHeader} from "@/components/article-page";
import {Callout} from "@/components/callout";
import {SopStepper} from "@/components/sop-stepper";
import {SOP_IPUBERS_NOTES, SOP_IPUBERS_PETANI, SOP_IPUBERS_TITIK_SERAH} from "@/data/sop";

const FLOWS = [SOP_IPUBERS_TITIK_SERAH, SOP_IPUBERS_PETANI];

export function IPubersView() {
  const [selectedId, setSelectedId] = useState(FLOWS[0].id);
  const activeFlow = FLOWS.find((f) => f.id === selectedId) ?? FLOWS[0];

  return (
    <ArticleContainer>
      <ArticleHeader
        eyebrow="Penyaluran ke Petani"
        eyebrowHref="/penyaluran"
        subtitle="i-Pubers adalah aplikasi di Titik Serah untuk menginput penyaluran pupuk bersubsidi secara digital, terintegrasi dengan data e-RDKK. Penebusan menggunakan KTP petani."
        title="Penebusan via i-Pubers (KTP)"
      />

      <Segment
        aria-label="Pilih alur i-Pubers"
        selectedKey={selectedId}
        onSelectionChange={(key) => setSelectedId(String(key))}
      >
        {FLOWS.map((flow) => (
          <Segment.Item key={flow.id} id={flow.id}>
            {flow.title}
          </Segment.Item>
        ))}
      </Segment>

      <div className="pt-6">
        {activeFlow.intro ? (
          <p className="text-muted mb-6 text-base leading-relaxed">{activeFlow.intro}</p>
        ) : null}
        <SopStepper flow={activeFlow} />
      </div>

      <Callout className="mt-10" tone="info" title="Foto adalah bukti penebusan">
        <span>
          Foto KTP dan petani menentukan lolosnya verifikasi.{" "}
          <Link className="text-accent inline-flex items-center gap-1 font-medium" href="/penyaluran/standar-foto">
            <Camera className="size-3.5" />
            Pelajari Standar Foto (Do &amp; Don&apos;t)
          </Link>
        </span>
      </Callout>

      <section className="mt-12">
        <h2 className="text-foreground text-xl font-semibold tracking-tight">Fitur Lain di i-Pubers</h2>
        <Card className="mt-4" variant="secondary">
          <Card.Content className="p-5">
            <ul className="flex flex-col gap-3">
              {SOP_IPUBERS_NOTES.map((note, i) => (
                <li key={i} className="text-foreground/85 flex gap-2.5 text-sm leading-relaxed">
                  <span className="bg-accent/60 mt-2 size-1.5 shrink-0 rounded-full" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </Card.Content>
        </Card>
      </section>
    </ArticleContainer>
  );
}
