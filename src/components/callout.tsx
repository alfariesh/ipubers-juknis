import type {IconType} from "@/data/types";
import type {ReactNode} from "react";

import {CircleCheck, CircleExclamation, CircleInfo, TriangleExclamation} from "@gravity-ui/icons";

export type CalloutTone = "info" | "warning" | "success" | "danger";

const TONE: Record<CalloutTone, {icon: IconType; ring: string; tint: string; accent: string}> = {
  info: {
    icon: CircleInfo,
    ring: "border-accent/25",
    tint: "bg-accent/5",
    accent: "text-accent",
  },
  success: {
    icon: CircleCheck,
    ring: "border-success/25",
    tint: "bg-success/5",
    accent: "text-success",
  },
  warning: {
    icon: TriangleExclamation,
    ring: "border-warning/30",
    tint: "bg-warning/5",
    accent: "text-warning",
  },
  danger: {
    icon: CircleExclamation,
    ring: "border-danger/25",
    tint: "bg-danger/5",
    accent: "text-danger",
  },
};

export interface CalloutProps {
  tone?: CalloutTone;
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Callout({tone = "info", title, children, className}: CalloutProps) {
  const {icon: Icon, ring, tint, accent} = TONE[tone];

  return (
    <div className={`flex gap-3 rounded-2xl border p-4 ${ring} ${tint} ${className ?? ""}`}>
      <Icon className={`mt-0.5 size-5 shrink-0 ${accent}`} />
      <div className="min-w-0 text-sm leading-relaxed">
        {title ? <p className="text-foreground font-semibold">{title}</p> : null}
        <div className={`text-foreground/80 ${title ? "mt-1" : ""}`}>{children}</div>
      </div>
    </div>
  );
}
