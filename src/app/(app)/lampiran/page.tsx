import type {Metadata} from "next";

import {ArrowRight, Database} from "@gravity-ui/icons";
import {Card, Chip} from "@heroui/react";
import Link from "next/link";

import {ArticleContainer, ArticleHeader} from "@/components/article-page";

export const metadata: Metadata = {
  title: "Lampiran",
  description: "Daftar Lampiran 1–11 Petunjuk Teknis Pengelolaan Pupuk Bersubsidi TA 2026.",
};

const LAMPIRAN: {no: number; title: string; desc: string; href?: string}[] = [
  {no: 1, title: "SK Pokja Pemantauan & Evaluasi", desc: "Susunan keanggotaan Kelompok Kerja kebijakan pupuk bersubsidi (Kemenko Pangan)."},
  {no: 2, title: "Form Pengawalan Penyaluran (Kartu Perbankan)", desc: "Format data e-RDKK dan data penyaluran per jenis pupuk untuk pengawalan via kartu perbankan."},
  {no: 3, title: "Surat Pernyataan Kebenaran Dokumen (SPKD)", desc: "Pernyataan kebenaran dokumen penyaluran sebagai syarat verifikasi-validasi."},
  {no: 4, title: "Berita Acara Hasil Verval Lapangan — Tim Kecamatan", desc: "Berita acara hasil verifikasi dan validasi lapangan oleh Tim Verval Kecamatan."},
  {no: 5, title: "Validasi Penyaluran i-Pubers pada e-Verval", desc: "Format validasi data penyaluran yang diinput Titik Serah melalui i-Pubers."},
  {no: 6, title: "SPKD — BUMN Pupuk", desc: "Surat pernyataan kebenaran dokumen dari BUMN Pupuk kepada Kuasa Pengguna Anggaran."},
  {no: 7, title: "BA Rekapitulasi Hasil Verval — Tim Pusat", desc: "Berita acara rekapitulasi hasil verifikasi dan validasi Tim Pusat."},
  {no: 8, title: "BA Hasil Verval Lapangan — Tim Pusat", desc: "Berita acara hasil verifikasi dan validasi lapangan Tim Pusat."},
  {no: 9, title: "Tata Cara Penginputan e-RDKK", desc: "Panduan input data e-RDKK, peran user, dan arti status pengajuan.", href: "/lampiran/e-rdkk"},
  {no: 10, title: "Format Laporan Bulanan Pelaku Usaha Distribusi", desc: "Persediaan awal, penebusan, penyaluran, dan persediaan akhir per gudang/kabupaten."},
  {no: 11, title: "Format Laporan Bulanan Titik Serah", desc: "Rekap persediaan dan penyaluran pupuk bersubsidi di Titik Serah."},
];

export default function Page() {
  return (
    <ArticleContainer>
      <ArticleHeader
        eyebrow="Referensi"
        subtitle="Lampiran Petunjuk Teknis Pengelolaan Pupuk Bersubsidi TA 2026 (Kepdirjen 36/2025) — berupa SK, format berita acara, formulir laporan, dan panduan sistem."
        title="Lampiran"
      />

      <div className="flex flex-col gap-3">
        {LAMPIRAN.map((item) => {
          const inner = (
            <Card className={item.href ? "hover:ring-accent/30 h-full transition hover:ring-1" : "h-full"}>
              <Card.Content className="flex items-start gap-4 p-4">
                <Chip className="mt-0.5 shrink-0 tabular-nums" color="default" size="sm" variant="soft">
                  {item.no}
                </Chip>
                <div className="min-w-0 flex-1">
                  <p className="text-foreground flex items-center gap-2 font-medium">
                    {item.title}
                    {item.href ? <Database className="text-accent size-4" /> : null}
                  </p>
                  <p className="text-muted mt-1 text-sm leading-relaxed">{item.desc}</p>
                </div>
                {item.href ? (
                  <ArrowRight className="text-muted mt-1 size-4 shrink-0" />
                ) : null}
              </Card.Content>
            </Card>
          );

          return item.href ? (
            <Link key={item.no} className="no-underline" href={item.href}>
              {inner}
            </Link>
          ) : (
            <div key={item.no}>{inner}</div>
          );
        })}
      </div>
    </ArticleContainer>
  );
}
