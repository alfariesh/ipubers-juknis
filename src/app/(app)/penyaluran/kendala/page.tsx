import type {Metadata} from "next";

import {KendalaView} from "@/components/kendala-view";

export const metadata: Metadata = {
  title: "Kendala & Cara Mengatasinya",
  description:
    "Penanganan kendala penebusan: beda data KTP, petani meninggal, diwakilkan, KTP hilang, pindah Titik Serah, penggarap, dan blankspot.",
};

export default function Page() {
  return <KendalaView />;
}
