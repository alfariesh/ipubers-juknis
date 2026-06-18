import type {ElementType, ReactNode} from "react";

export type ContainerWidth = "prose" | "wide";

export interface ContainerProps {
  children: ReactNode;
  /**
   * Content measure:
   * - `wide` (default): the site shell width — landing, grids, nav and footer all
   *   align to this edge.
   * - `prose`: a narrower single-column reading measure for article text.
   */
  width?: ContainerWidth;
  /** Element to render. Defaults to a `div`. */
  as?: ElementType;
  className?: string;
}

// Single source of truth for horizontal layout. The navbar header is aligned to
// the `wide` measure + gutter via a rule in globals.css — keep them in sync.
const MAX_WIDTH: Record<ContainerWidth, string> = {
  prose: "max-w-3xl",
  wide: "max-w-6xl",
};

/**
 * Centers page content at a consistent max-width with a consistent responsive
 * gutter (`px-4 sm:px-6`). Vertical spacing stays the caller's responsibility —
 * pass `py-*`/`pt-*` through `className`.
 */
export function Container({children, width = "wide", as: Tag = "div", className}: ContainerProps) {
  return (
    <Tag className={`mx-auto w-full ${MAX_WIDTH[width]} px-4 sm:px-6 ${className ?? ""}`}>
      {children}
    </Tag>
  );
}
