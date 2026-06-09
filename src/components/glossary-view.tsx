"use client";

import {Magnifier} from "@gravity-ui/icons";
import {Chip} from "@heroui/react";
import {Segment} from "@heroui-pro/react";
import {useMemo, useState} from "react";

import {ArticleContainer, ArticleHeader} from "@/components/article-page";
import {GLOSSARY, GLOSSARY_CATEGORIES} from "@/data/glossary";

const SOURCE_LABEL: Record<string, string> = {
  "kepdirjen-36": "Juknis 36/2025",
  "kepdirjen-37": "Pedoman 37/2025",
};

export function GlossaryView() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    return GLOSSARY.filter((term) => {
      if (category !== "all" && term.category !== category) return false;
      if (!q) return true;

      const haystack = [term.term, term.abbr ?? "", term.definition, ...(term.aliases ?? [])]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [query, category]);

  return (
    <ArticleContainer>
      <ArticleHeader
        eyebrow="Referensi"
        subtitle="Daftar istilah dan singkatan penting dalam pengelolaan dan penyaluran pupuk bersubsidi, dari kedua Keputusan Dirjen PSP."
        title="Glosarium"
      />

      <div className="bg-background sticky top-16 z-10 -mx-4 mb-6 flex flex-col gap-3 px-4 py-3 sm:-mx-6 sm:px-6">
        <div className="border-separator/70 bg-surface focus-within:ring-accent/40 flex items-center gap-2 rounded-xl border px-3 py-2 focus-within:ring-1">
          <Magnifier className="text-muted size-4 shrink-0" />
          <input
            aria-label="Cari istilah"
            className="text-foreground placeholder:text-muted w-full bg-transparent text-sm outline-none"
            placeholder="Cari istilah atau singkatan…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="relative">
          <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <Segment
              aria-label="Kategori istilah"
              selectedKey={category}
              onSelectionChange={(key) => setCategory(String(key))}
            >
              <Segment.Item id="all">Semua</Segment.Item>
              {GLOSSARY_CATEGORIES.map((cat) => (
                <Segment.Item key={cat.id} id={cat.id}>
                  {cat.label}
                </Segment.Item>
              ))}
            </Segment>
          </div>
          <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l to-transparent sm:hidden" />
        </div>
      </div>

      {results.length === 0 ? (
        <div className="text-muted border-separator/60 rounded-2xl border border-dashed py-16 text-center text-sm">
          Tidak ada istilah yang cocok dengan pencarian.
        </div>
      ) : (
        <dl className="flex flex-col gap-3">
          {results.map((term) => (
            <div
              key={term.id}
              className="border-separator/60 bg-surface scroll-mt-24 rounded-2xl border p-4"
              id={term.id}
            >
              <dt className="flex flex-wrap items-center gap-2">
                <span className="text-foreground font-semibold">{term.term}</span>
                {term.abbr ? (
                  <Chip color="accent" size="sm" variant="soft">
                    {term.abbr}
                  </Chip>
                ) : null}
                <span className="text-muted ml-auto text-xs">{SOURCE_LABEL[term.source]}</span>
              </dt>
              <dd className="text-muted mt-1.5 text-sm leading-relaxed">{term.definition}</dd>
            </div>
          ))}
        </dl>
      )}
    </ArticleContainer>
  );
}
