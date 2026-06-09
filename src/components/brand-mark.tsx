interface BrandMarkProps {
  className?: string;
}

/** Compact agricultural logo mark — a sprouting leaf inside a rounded accent tile. */
export function BrandMark({className}: BrandMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={`bg-accent text-accent-foreground inline-flex size-8 items-center justify-center rounded-xl ${className ?? ""}`}
    >
      <svg
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path d="M12 20v-7" />
        <path d="M12 13c0-3.3 2.7-6 6-6 0 3.3-2.7 6-6 6Z" />
        <path d="M12 15c0-2.8-2.2-5-5-5 0 2.8 2.2 5 5 5Z" />
      </svg>
    </span>
  );
}
