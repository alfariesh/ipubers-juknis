import type {SearchEntry} from "./types";

import {GLOSSARY} from "./glossary";
import {LETTER_TEMPLATES} from "./letter-templates";
import {ALL_NAV_ITEMS, NAV_GROUPS} from "./navigation";
import {TROUBLESHOOTING} from "./troubleshooting";

function pageEntries(): SearchEntry[] {
  return ALL_NAV_ITEMS.filter((item) => item.href !== "/").map((item) => {
    const group = NAV_GROUPS.find((g) => g.items.includes(item));

    return {
      id: `page:${item.href}`,
      title: item.label,
      subtitle: item.description ?? group?.label ?? "Halaman",
      href: item.href,
      kind: group?.id === "penyaluran" ? "Penyaluran" : "Halaman",
    };
  });
}

function glossaryEntries(): SearchEntry[] {
  return GLOSSARY.map((term) => ({
    id: `glosarium:${term.id}`,
    title: term.abbr ? `${term.term} (${term.abbr})` : term.term,
    subtitle: term.definition,
    href: `/glosarium#${term.id}`,
    kind: "Glosarium",
  }));
}

function kendalaEntries(): SearchEntry[] {
  return TROUBLESHOOTING.map((scenario) => ({
    id: `kendala:${scenario.id}`,
    title: scenario.problem,
    subtitle: scenario.summary,
    href: `/penyaluran/kendala#${scenario.id}`,
    kind: "Kendala",
  }));
}

function suratEntries(): SearchEntry[] {
  return LETTER_TEMPLATES.map((letter) => ({
    id: `surat:${letter.id}`,
    title: `${letter.code} — ${letter.title}`,
    subtitle: letter.purpose,
    href: `/format-surat#${letter.id}`,
    kind: "Surat",
  }));
}

/** Aggregated search index for the Cmd+K palette. */
export const SEARCH_INDEX: readonly SearchEntry[] = [
  ...pageEntries(),
  ...glossaryEntries(),
  ...kendalaEntries(),
  ...suratEntries(),
];
