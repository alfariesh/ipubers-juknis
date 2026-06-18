"use client";

import {ArrowRight, Camera, ChevronRight, NodesRight} from "@gravity-ui/icons";
import {Avatar, Card, Chip, Separator} from "@heroui/react";
import {ItemCard, ItemCardGroup, Widget} from "@heroui-pro/react";
import Link from "next/link";
import {Fragment, type AnchorHTMLAttributes} from "react";

import {Container} from "@/components/container";
import {LinkButton} from "@/components/link-button";
import {LogoMarquee} from "@/components/logo-marquee";
import {NAV_GROUPS} from "@/data/navigation";
import {KPI_STATS, TUJUH_TEPAT} from "@/data/stats";

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="from-accent/12 via-background to-background relative overflow-hidden bg-gradient-to-b">
        <Container className="pt-14 pb-12 text-center sm:pt-20 sm:pb-16">
          <span className="border-separator/60 bg-surface text-muted inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium">
            <span className="bg-accent size-1.5 rounded-full" />
            Tahun Anggaran 2026
          </span>
          <h1 className="text-foreground mt-6 text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Panduan Penyaluran Pupuk Bersubsidi ke Petani
          </h1>
          <p className="text-muted mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed sm:text-lg">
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
        </Container>
      </section>

      <div className="flex flex-col gap-12 py-12">
      {/* Stat band */}
      <Container as="section">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {KPI_STATS.map((stat) => {
            const Icon = stat.icon;

            return (
              <Widget key={stat.id}>
                <Widget.Header className="py-4">
                  <div className="flex items-center gap-2.5">
                    <span className="bg-accent/12 text-accent inline-flex size-8 shrink-0 items-center justify-center rounded-lg">
                      <Icon className="size-4" />
                    </span>
                    <div className="flex min-w-0 flex-col">
                      <Widget.Title>{stat.label}</Widget.Title>
                      {stat.note ? <Widget.Description>{stat.note}</Widget.Description> : null}
                    </div>
                  </div>
                </Widget.Header>
                <Widget.Content>
                  <div className="text-foreground flex items-baseline gap-1 text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
                    {stat.value}
                    {stat.unit ? (
                      <span className="text-muted text-sm font-medium">{stat.unit}</span>
                    ) : null}
                  </div>
                  {stat.chips ? (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {stat.chips.map((chip) => (
                        <Chip key={chip.label} color={chip.color} size="sm" variant="soft">
                          {chip.label}
                        </Chip>
                      ))}
                    </div>
                  ) : null}
                  {stat.avatarGroup ? (
                    <div className="mt-3 flex -space-x-2">
                      {stat.avatarGroup.map((user) => (
                        <Avatar key={user.name} className="ring-background size-7 ring-2">
                          {user.src ? <Avatar.Image alt={user.name} src={user.src} /> : null}
                          <Avatar.Fallback className="text-[10px]">
                            {user.name.split(" ").map((n) => n[0]).join("")}
                          </Avatar.Fallback>
                        </Avatar>
                      ))}
                      <Avatar className="ring-background size-7 ring-2">
                        <Avatar.Fallback className="text-[10px]">+jt</Avatar.Fallback>
                      </Avatar>
                    </div>
                  ) : null}
                </Widget.Content>
              </Widget>
            );
          })}
        </div>
      </Container>

      {/* 7 Tepat */}
      <Container as="section">
        <div className="mb-6 text-center">
          <h2 className="text-foreground text-2xl font-semibold tracking-tight">Prinsip 7 Tepat</h2>
          <p className="text-muted mt-2 text-base">
            Tata kelola pupuk bersubsidi 2026 diarahkan untuk memenuhi tujuh ketepatan.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-7">
          {TUJUH_TEPAT.map((tepat) => {
            const Icon = tepat.icon;

            return (
              <Card key={tepat.id} variant="secondary">
                <Card.Content className="flex flex-row items-center gap-3 p-3.5 text-left sm:flex-col sm:gap-2 sm:p-4 sm:text-center">
                  <span className="bg-accent/12 text-accent inline-flex size-9 shrink-0 items-center justify-center rounded-xl">
                    <Icon className="size-5" />
                  </span>
                  <div className="flex min-w-0 flex-col sm:items-center">
                    <span className="text-foreground text-sm font-semibold">{tepat.title}</span>
                    <span className="text-muted text-xs leading-snug">{tepat.description}</span>
                  </div>
                </Card.Content>
              </Card>
            );
          })}
        </div>
      </Container>

      {/* Section hub */}
      <Container as="section">
        <div className="mb-6">
          <h2 className="text-foreground text-2xl font-semibold tracking-tight">Jelajahi Panduan</h2>
          <p className="text-muted mt-2 text-base">Semua topik, dikelompokkan agar mudah ditemukan.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {NAV_GROUPS.map((group) => {
            return (
              <ItemCardGroup key={group.id} className="overflow-hidden shadow-none bg-surface/70">
                <ItemCardGroup.Header>
                  <ItemCardGroup.Title>{group.label}</ItemCardGroup.Title>
                  {group.tagline ? <ItemCardGroup.Description>{group.tagline}</ItemCardGroup.Description> : null}
                </ItemCardGroup.Header>
                {group.items.map((item, i) => {
                  const ItemIcon = item.icon;

                  return (
                    <Fragment key={item.href}>
                      {i > 0 && <Separator className="opacity-50" />}
                      <ItemCard
                        render={(props) => (
                          <Link
                            href={item.href}
                            {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
                          />
                        )}
                      >
                        <ItemCard.Icon><ItemIcon /></ItemCard.Icon>
                        <ItemCard.Content className="min-w-0">
                          <ItemCard.Title>
                            {item.label}
                            {item.badge ? (
                              <span className="bg-accent/15 text-accent ml-1.5 rounded-full px-1.5 py-px text-[10px] font-semibold">
                                {item.badge}
                              </span>
                            ) : null}
                          </ItemCard.Title>
                          {item.description ? (
                            <ItemCard.Description className="overflow-hidden">
                              <span className="block truncate">{item.description}</span>
                            </ItemCard.Description>
                          ) : null}
                        </ItemCard.Content>
                        <ItemCard.Action>
                          <ChevronRight className="text-muted size-4" />
                        </ItemCard.Action>
                      </ItemCard>
                    </Fragment>
                  );
                })}
              </ItemCardGroup>
            );
          })}
        </div>
      </Container>

      {/* Partner / institution logos */}
      <Container as="section">
        <LogoMarquee />
      </Container>

      {/* Centerpiece teaser */}
      <Container as="section">
        <Card className="bg-surface/70 overflow-hidden shadow-none">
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
      </Container>
      </div>
    </div>
  );
}
