import type {ComponentType} from "react";

export type IconType = ComponentType<{className?: string}>;

/** A single navigable destination in the knowledge base. */
export interface NavItem {
  href: string;
  label: string;
  /** Short description used in dropdowns, hub cards, and search. */
  description?: string;
  icon: IconType;
  /** Optional pill shown next to the label (e.g. "Penting"). */
  badge?: string;
}

/** A labelled group of nav items — drives header dropdowns and the footer sitemap. */
export interface NavGroup {
  id: string;
  label: string;
  /** Short tagline shown under the group heading on hub/landing surfaces. */
  tagline?: string;
  icon: IconType;
  /** Highlighted groups (the centerpiece) get accent treatment. */
  highlight?: boolean;
  items: readonly NavItem[];
}

/** Headline statistic for the landing stat band. */
export interface KpiStat {
  id: string;
  label: string;
  value: string;
  unit?: string;
  note?: string;
  icon: IconType;
  trend?: {value: string; direction: "up" | "down" | "neutral"};
  chips?: readonly {label: string; color: "default" | "accent" | "success" | "warning" | "danger"}[];
  avatarGroup?: readonly {name: string; src?: string}[];
}

/** One of the "7 Tepat" principles. */
export interface TepatItem {
  id: string;
  title: string;
  description: string;
  icon: IconType;
}

/** Generic content block — rendered by the ContentBlock dispatcher. */
export type ContentBlock =
  | {kind: "paragraph"; body: string}
  | {kind: "callout"; tone: "info" | "warning" | "success" | "danger"; title?: string; body: string}
  | {kind: "list"; ordered?: boolean; items: readonly string[]}
  | {kind: "table"; columns: readonly string[]; rows: readonly (readonly string[])[]; caption?: string}
  | {kind: "keyValue"; pairs: readonly {label: string; value: string}[]}
  | {kind: "steps"; items: readonly string[]};

/** A self-contained article section (anchored for the FloatingToc). */
export interface ArticleSection {
  id: string;
  heading: string;
  intro?: string;
  blocks: readonly ContentBlock[];
}

/** A full policy/reference page assembled from sections. */
export interface PolicyPage {
  slug: string;
  title: string;
  subtitle?: string;
  sections: readonly ArticleSection[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  abbr?: string;
  definition: string;
  source: "kepdirjen-36" | "kepdirjen-37";
  category: "umum" | "kelembagaan" | "aplikasi" | "perbankan" | "dokumen";
  aliases?: readonly string[];
}

export type SopAudience = "titik-serah" | "petani";

export interface SopStep {
  title: string;
  description: string;
  tips?: readonly string[];
  warning?: string;
}

export interface SopFlow {
  id: string;
  title: string;
  audience?: SopAudience;
  intro?: string;
  prerequisites?: readonly string[];
  steps: readonly SopStep[];
}

export interface SopVariant {
  id: string;
  label: string;
  steps: readonly string[];
}

export type PhotoVerdict = "benar" | "salah";

export interface PhotoExample {
  id: string;
  verdict: PhotoVerdict;
  title: string;
  reason: string;
  /** Path to the example image under /public. Replace placeholders with real photos. */
  image: string;
}

export interface PhotoStandard {
  id: string;
  title: string;
  rule: string;
  requirements: readonly string[];
  examples: readonly PhotoExample[];
}

export interface PhotoTip {
  id: string;
  tone: "do" | "dont";
  title: string;
  body: string;
  icon: IconType;
}

export interface TroubleshootScenario {
  id: string;
  problem: string;
  summary: string;
  steps: readonly string[];
  requiredDocs?: readonly string[];
  constraints?: readonly string[];
  letterRef?: {label: string; href: string};
}

export interface LetterTemplate {
  id: string;
  code: string;
  title: string;
  purpose: string;
  fields: readonly string[];
  notes?: readonly string[];
  source: "kepdirjen-36" | "kepdirjen-37";
}

export interface Regulation {
  id: string;
  number: string;
  title: string;
  issuer: string;
  date: string;
  note?: string;
}

export type SearchKind = "Halaman" | "Penyaluran" | "Glosarium" | "Kendala" | "Surat";

export interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  kind: SearchKind;
}
