"use client";

import type {PhotoStandard} from "@/data/types";

import {CircleCheck, CircleXmark} from "@gravity-ui/icons";
import {Card, Chip} from "@heroui/react";
import {Segment} from "@heroui-pro/react";
import {useState} from "react";

import {ArticleContainer, ArticleHeader} from "@/components/article-page";
import {Callout} from "@/components/callout";
import {DoDontCard} from "@/components/do-dont-card";
import {PHOTO_RULES, PHOTO_STANDARDS, PHOTO_TIPS} from "@/data/photo-standards";

function ExampleGroup({
  standard,
  verdict,
}: {
  standard: PhotoStandard;
  verdict: "benar" | "salah";
}) {
  const examples = standard.examples.filter((example) => example.verdict === verdict);
  const isBenar = verdict === "benar";

  return (
    <div>
      <h3 className="text-foreground flex items-center gap-2 text-sm font-semibold">
        {isBenar ? (
          <CircleCheck className="text-success size-4" />
        ) : (
          <CircleXmark className="text-danger size-4" />
        )}
        {isBenar ? "Contoh yang Benar" : "Contoh yang Salah"}
      </h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {examples.map((example) => (
          <DoDontCard key={example.id} example={example} />
        ))}
      </div>
    </div>
  );
}

function StandardPanel({standard}: {standard: PhotoStandard}) {
  return (
    <div className="flex flex-col gap-8 pt-6">
      <Card variant="secondary">
        <Card.Content className="p-5">
          <p className="text-foreground font-medium">{standard.rule}</p>
          <ul className="mt-3 flex flex-col gap-2">
            {standard.requirements.map((req, i) => (
              <li key={i} className="text-muted flex gap-2.5 text-sm leading-relaxed">
                <CircleCheck className="text-success mt-0.5 size-4 shrink-0" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </Card.Content>
      </Card>
      <ExampleGroup standard={standard} verdict="benar" />
      <ExampleGroup standard={standard} verdict="salah" />
    </div>
  );
}

export function PhotoStandardsView() {
  const [selectedId, setSelectedId] = useState(PHOTO_STANDARDS[0].id);
  const activeStandard = PHOTO_STANDARDS.find((s) => s.id === selectedId) ?? PHOTO_STANDARDS[0];

  return (
    <ArticleContainer width="wide">
      <ArticleHeader
        eyebrow="Penyaluran ke Petani"
        eyebrowHref="/penyaluran"
        subtitle="Foto KTP dan foto petani adalah bukti penebusan yang menentukan lolos atau tidaknya verifikasi. Pelajari contoh yang benar, yang ditolak, dan tips agar foto Anda sah."
        title="Standar Foto Penebusan (Do & Don't)"
      />

      <Callout title="Aturan wajib pengambilan foto" tone="warning">
        <ul className="mt-1 flex flex-col gap-1.5">
          {PHOTO_RULES.map((rule, i) => (
            <li key={i} className="flex gap-2">
              <span className="bg-warning/70 mt-2 size-1.5 shrink-0 rounded-full" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </Callout>

      <div className="mt-10">
        <Segment
          aria-label="Pilih standar foto"
          selectedKey={selectedId}
          onSelectionChange={(key) => setSelectedId(String(key))}
        >
          {PHOTO_STANDARDS.map((standard) => (
            <Segment.Item key={standard.id} id={standard.id}>
              {standard.title}
            </Segment.Item>
          ))}
        </Segment>
        <StandardPanel standard={activeStandard} />
      </div>

      <section className="mt-14">
        <h2 className="text-foreground text-xl font-semibold tracking-tight">Tips Tambahan</h2>
        <p className="text-muted mt-2 text-sm leading-relaxed">
          Praktik baik di lapangan agar foto lebih mudah lolos verifikasi. Bersifat anjuran,
          melengkapi ketentuan resmi di atas.
        </p>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PHOTO_TIPS.map((tip) => {
            const Icon = tip.icon;
            const isDo = tip.tone === "do";

            return (
              <Card key={tip.id} variant="secondary">
                <Card.Content className="flex items-start gap-3 p-4">
                  <span
                    className={`mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-xl ${
                      isDo ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
                    }`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-foreground font-medium">{tip.title}</span>
                      <Chip color={isDo ? "success" : "danger"} size="sm" variant="soft">
                        {isDo ? "Lakukan" : "Hindari"}
                      </Chip>
                    </div>
                    <p className="text-muted mt-1 text-sm leading-relaxed">{tip.body}</p>
                  </div>
                </Card.Content>
              </Card>
            );
          })}
        </div>
      </section>
    </ArticleContainer>
  );
}
