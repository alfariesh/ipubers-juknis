import type {Metadata} from "next";

import {CircleInfo} from "@gravity-ui/icons";
import {Card, Chip} from "@heroui/react";

import {ArticleContainer, ArticleHeader} from "@/components/article-page";
import {LETTER_TEMPLATES} from "@/data/letter-templates";

export const metadata: Metadata = {
  title: "Format Surat",
  description:
    "Template/format surat untuk penyaluran pupuk bersubsidi: beda data, ahli waris, masih hidup, surat kuasa, penggarap, dan blankspot.",
};

export default function Page() {
  return (
    <ArticleContainer>
      <ArticleHeader
        eyebrow="Referensi"
        subtitle="Daftar format surat pendukung penebusan dan penyaluran (Format II.1–II.6, Kepdirjen 37/2025). Susun pada kop dan format resmi sesuai dokumen asli."
        title="Format Surat"
      />

      <div className="flex flex-col gap-5">
        {LETTER_TEMPLATES.map((letter) => (
          <Card key={letter.id} className="scroll-mt-24" id={letter.id}>
            <Card.Header className="gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Chip color="accent" size="sm" variant="soft">
                  {letter.code}
                </Chip>
                <Card.Title className="text-base">{letter.title}</Card.Title>
              </div>
              <Card.Description>{letter.purpose}</Card.Description>
            </Card.Header>
            <Card.Content className="flex flex-col gap-4">
              <div>
                <span className="text-foreground text-sm font-semibold">Isi pokok surat</span>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {letter.fields.map((field, i) => (
                    <li key={i} className="text-foreground/85 flex gap-2.5 text-sm leading-relaxed">
                      <span className="bg-accent/60 mt-2 size-1.5 shrink-0 rounded-full" />
                      <span>{field}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {letter.notes ? (
                <div className="border-accent/20 bg-accent/5 flex gap-2 rounded-xl border px-3 py-2.5">
                  <CircleInfo className="text-accent mt-0.5 size-4 shrink-0" />
                  <ul className="flex flex-col gap-1">
                    {letter.notes.map((note, i) => (
                      <li key={i} className="text-foreground/80 text-sm leading-relaxed">
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </Card.Content>
          </Card>
        ))}
      </div>
    </ArticleContainer>
  );
}
