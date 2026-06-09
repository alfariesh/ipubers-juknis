import type {Metadata} from "next";

import {GlossaryView} from "@/components/glossary-view";

export const metadata: Metadata = {
  title: "Glosarium",
  description:
    "Daftar istilah dan singkatan pengelolaan & penyaluran pupuk bersubsidi: i-Pubers, e-RDKK, Titik Serah, HET, EDC, dan lainnya.",
};

export default function Page() {
  return <GlossaryView />;
}
