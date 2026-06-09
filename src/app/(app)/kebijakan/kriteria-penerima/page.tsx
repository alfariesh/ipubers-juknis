import type {Metadata} from "next";

import {PolicyArticle} from "@/components/article-page";
import {POLICY_EYEBROW, POLICY_PAGES} from "@/data/policy-sections";

const SLUG = "kriteria-penerima";

export const metadata: Metadata = {
  title: POLICY_PAGES[SLUG].title,
  description: POLICY_PAGES[SLUG].subtitle,
};

export default function Page() {
  return <PolicyArticle eyebrow={POLICY_EYEBROW[SLUG]} page={POLICY_PAGES[SLUG]} />;
}
