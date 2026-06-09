import type {PhotoExample} from "@/data/types";

import {CircleCheck, CircleXmark} from "@gravity-ui/icons";
import {Card, Chip} from "@heroui/react";

export function DoDontCard({example}: {example: PhotoExample}) {
  const isBenar = example.verdict === "benar";
  const Icon = isBenar ? CircleCheck : CircleXmark;

  return (
    <Card
      className={`h-full ${isBenar ? "ring-success/25" : "ring-danger/25"} ring-1`}
      variant="secondary"
    >
      <Card.Content className="flex flex-col gap-3 p-5">
        <Chip color={isBenar ? "success" : "danger"} variant="soft">
          <Icon className="size-3.5" />
          {isBenar ? "Benar" : "Salah"}
        </Chip>
        <div>
          <p className="text-foreground font-medium">{example.title}</p>
          <p className="text-muted mt-1 text-sm leading-relaxed">{example.reason}</p>
        </div>
      </Card.Content>
    </Card>
  );
}
