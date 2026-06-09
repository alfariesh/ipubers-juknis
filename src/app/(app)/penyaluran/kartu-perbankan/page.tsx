import type {Metadata} from "next";

import {KartuPerbankanView} from "@/components/kartu-perbankan-view";

export const metadata: Metadata = {
  title: "Penebusan via Kartu Perbankan",
  description: "SOP mesin EDC (Mpos, Pax, Verifone, Ingenico, Sunmi) dan transaksi Kartu Tani via BRILink.",
};

export default function Page() {
  return <KartuPerbankanView />;
}
