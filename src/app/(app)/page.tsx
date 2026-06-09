import {ArrowRight, Camera, NodesRight} from "@gravity-ui/icons";
import {Card} from "@heroui/react";
import Link from "next/link";

import {LinkButton} from "@/components/link-button";
import {NAV_GROUPS} from "@/data/navigation";
import {KPI_STATS, TUJUH_TEPAT} from "@/data/stats";

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="from-accent/12 via-background to-background relative overflow-hidden bg-gradient-to-b">
        <div className="mx-auto w-full max-w-5xl px-4 pt-20 pb-16 text-center sm:px-6">
          <span className="border-separator/60 bg-surface text-muted inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium">
            <span className="bg-accent size-1.5 rounded-full" />
            Tahun Anggaran 2026
          </span>
          <h1 className="text-foreground mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Panduan Penyaluran Pupuk Bersubsidi ke Petani
          </h1>
          <p className="text-muted mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed">
            Basis pengetahuan praktis untuk Titik Serah, penyuluh, dan tim verifikasi: SOP i-Pubers,
            standar foto yang benar dan salah, penanganan kendala lapangan, hingga kebijakan dan
            dasar hukumnya.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <LinkButton className="gap-2" href="/penyaluran/standar-foto" variant="primary">
              <Camera className="size-4" />
              Lihat Standar Foto
            </LinkButton>
            <LinkButton className="gap-2" href="/penyaluran" variant="outline">
              Alur Penyaluran
              <ArrowRight className="size-4" />
            </LinkButton>
          </div>
        </div>
      </section>

      {/* Stat band */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {KPI_STATS.map((stat) => {
            const Icon = stat.icon;

            return (
              <Card key={stat.id} variant="secondary">
                <Card.Content className="p-5">
                  <span className="bg-accent/12 text-accent inline-flex size-8 items-center justify-center rounded-lg">
                    <Icon className="size-4" />
                  </span>
                  <div className="text-foreground mt-3 flex items-baseline gap-1 text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
                    {stat.value}
                    {stat.unit ? (
                      <span className="text-muted text-sm font-medium">{stat.unit}</span>
                    ) : null}
                  </div>
                  <p className="text-foreground/80 mt-1 text-sm font-medium">{stat.label}</p>
                  {stat.note ? <p className="text-muted mt-0.5 text-xs">{stat.note}</p> : null}
                </Card.Content>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 7 Tepat */}
      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 text-center">
          <h2 className="text-foreground text-2xl font-semibold tracking-tight">Prinsip 7 Tepat</h2>
          <p className="text-muted mt-2 text-base">
            Tata kelola pupuk bersubsidi 2026 diarahkan untuk memenuhi tujuh ketepatan.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
          {TUJUH_TEPAT.map((tepat) => {
            const Icon = tepat.icon;

            return (
              <Card key={tepat.id} variant="secondary">
                <Card.Content className="flex flex-col items-center gap-2 p-4 text-center">
                  <span className="bg-accent/12 text-accent inline-flex size-9 items-center justify-center rounded-xl">
                    <Icon className="size-5" />
                  </span>
                  <span className="text-foreground text-sm font-semibold">{tepat.title}</span>
                  <span className="text-muted text-xs leading-snug">{tepat.description}</span>
                </Card.Content>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Section hub */}
      <section className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6">
        <div className="mb-6">
          <h2 className="text-foreground text-2xl font-semibold tracking-tight">Jelajahi Panduan</h2>
          <p className="text-muted mt-2 text-base">Semua topik, dikelompokkan agar mudah ditemukan.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {NAV_GROUPS.map((group) => {
            const GroupIcon = group.icon;

            return (
              <Card key={group.id} className={group.highlight ? "ring-accent/30 ring-1" : undefined}>
                <Card.Header className="gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex size-9 items-center justify-center rounded-xl ${
                        group.highlight
                          ? "bg-accent/15 text-accent"
                          : "bg-surface-secondary text-muted"
                      }`}
                    >
                      <GroupIcon className="size-5" />
                    </span>
                    <Card.Title className="text-base">{group.label}</Card.Title>
                  </div>
                  {group.tagline ? <Card.Description>{group.tagline}</Card.Description> : null}
                </Card.Header>
                <Card.Content>
                  <ul className="flex flex-col">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          className="text-foreground hover:bg-surface-secondary -mx-2 flex items-center justify-between gap-2 rounded-lg px-2 py-2 text-sm no-underline"
                          href={item.href}
                        >
                          <span className="flex items-center gap-2">
                            {item.label}
                            {item.badge ? (
                              <span className="bg-accent/15 text-accent rounded-full px-1.5 py-px text-[10px] font-semibold">
                                {item.badge}
                              </span>
                            ) : null}
                          </span>
                          <ArrowRight className="text-muted size-3.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Card.Content>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Centerpiece teaser */}
      <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
        <Card className="bg-surface-secondary/50 overflow-hidden">
          <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <span className="text-accent flex items-center gap-2 text-sm font-medium">
                <NodesRight className="size-4" />
                Sorotan
              </span>
              <h2 className="text-foreground mt-2 text-2xl font-semibold tracking-tight">
                Foto penebusan: yang benar dan yang ditolak
              </h2>
              <p className="text-muted mt-3 text-base leading-relaxed">
                Foto KTP dan petani wajib diambil langsung dari aplikasi i-Pubers dengan geotagging
                dan timestamp. Pelajari contoh foto yang benar, contoh yang ditolak, dan tips agar
                penebusan lolos verifikasi.
              </p>
              <LinkButton className="mt-6 gap-2" href="/penyaluran/standar-foto" variant="primary">
                Buka Standar Foto
                <ArrowRight className="size-4" />
              </LinkButton>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="border-success/30 bg-success/5 rounded-2xl border p-4">
                <span className="text-success text-xs font-semibold">BENAR</span>
                <p className="text-foreground mt-1 text-sm font-medium">Foto setengah badan, jelas</p>
                <p className="text-muted mt-1 text-xs">Wajah terlihat, ada timestamp &amp; lokasi.</p>
              </div>
              <div className="border-danger/30 bg-danger/5 rounded-2xl border p-4">
                <span className="text-danger text-xs font-semibold">SALAH</span>
                <p className="text-foreground mt-1 text-sm font-medium">Foto buram / terpotong</p>
                <p className="text-muted mt-1 text-xs">Tidak jelas atau tanpa timestamp.</p>
              </div>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
