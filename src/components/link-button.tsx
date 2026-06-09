import type {ComponentProps} from "react";

import {buttonVariants} from "@heroui/react";
import Link from "next/link";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "outline"
  | "ghost"
  | "danger"
  | "danger-soft";

type ButtonSize = "sm" | "md" | "lg";

export interface LinkButtonProps extends Omit<ComponentProps<typeof Link>, "className"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/** A Next.js Link styled as a HeroUI Button — gives client-side nav with button visuals. */
export function LinkButton({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link className={buttonVariants({variant, size, class: className})} {...props}>
      {children}
    </Link>
  );
}
