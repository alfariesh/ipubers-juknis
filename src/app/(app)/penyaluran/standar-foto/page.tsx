import type {Metadata} from "next";

import {PhotoStandardsView} from "@/components/photo-standards-view";

export const metadata: Metadata = {
  title: "Standar Foto Penebusan (Do & Don't)",
  description:
    "Contoh foto KTP dan petani yang benar dan salah untuk penebusan via i-Pubers, plus tips agar lolos verifikasi.",
};

export default function Page() {
  return <PhotoStandardsView />;
}
