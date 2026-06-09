import type {PhotoExample} from "@/data/types";

import {CircleCheck, CircleXmark} from "@gravity-ui/icons";
import {Chip} from "@heroui/react";
import {Widget} from "@heroui-pro/react";
import Image from "next/image";

export function DoDontCard({example}: {example: PhotoExample}) {
  const isBenar = example.verdict === "benar";
  const Icon = isBenar ? CircleCheck : CircleXmark;

  return (
    <Widget
      className={`ring-1 ${isBenar ? "bg-success/10 ring-success/20" : "bg-danger/10 ring-danger/20"}`}
    >
      {/* Header (colored): chip → title → description */}
      <Widget.Header>
        <div className="flex flex-col items-start gap-2 py-3">
          <Chip color={isBenar ? "success" : "danger"} variant="soft">
            <Icon className="size-3.5" />
            {isBenar ? "Benar" : "Salah"}
          </Chip>
          <div className="flex flex-col gap-1">
            <Widget.Title>{example.title}</Widget.Title>
            <Widget.Description className="text-sm! leading-relaxed">
              {example.reason}
            </Widget.Description>
          </div>
        </div>
      </Widget.Header>

      {/* Surface content: the example image */}
      <Widget.Content className="relative aspect-[3/2] p-0">
        <Image
          alt={`Contoh foto: ${example.title}`}
          className="object-cover"
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          src={example.image}
        />
      </Widget.Content>
    </Widget>
  );
}
