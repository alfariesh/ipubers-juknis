import type {Metadata} from "next";

import {IPubersView} from "@/components/ipubers-view";

export const metadata: Metadata = {
  title: "Penebusan via i-Pubers (KTP)",
  description: "SOP aplikasi i-Pubers untuk Titik Serah dan petani pada penebusan pupuk bersubsidi.",
};

export default function Page() {
  return <IPubersView />;
}
