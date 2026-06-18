import Image from "next/image";

interface MarqueeLogo {
  src: string;
  alt: string;
}

// Institutions involved in the subsidized-fertilizer distribution ecosystem.
const LOGOS: MarqueeLogo[] = [
  {src: "/Kementan 1.svg", alt: "Kementerian Pertanian"},
  {src: "/BUMN 1.svg", alt: "Kementerian BUMN"},
  {src: "/PIHC.svg", alt: "Pupuk Indonesia (PIHC)"},
  {src: "/Himbara 1.svg", alt: "Himbara"},
  {src: "/BRI 1.svg", alt: "Bank BRI"},
  {src: "/BSI 1.svg", alt: "Bank Syariah Indonesia"},
];

export interface LogoMarqueeProps {
  /** Optional muted label shown above the strip. */
  label?: string;
  className?: string;
}

/**
 * An infinitely scrolling strip of partner/institution logos. The track holds
 * two identical copies and translates by -50% so the loop is seamless. Pauses on
 * hover and is disabled entirely under `prefers-reduced-motion`. The CSS lives in
 * globals.css (`@keyframes marquee`).
 */
export function LogoMarquee({
  label = "Ekosistem penyaluran pupuk bersubsidi",
  className,
}: LogoMarqueeProps) {
  return (
    <div className={`py-8 sm:py-10 ${className ?? ""}`}>
      {label ? (
        <p className="text-muted mb-6 text-center text-xs font-medium tracking-wide uppercase">
          {label}
        </p>
      ) : null}
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul className="flex w-max animate-[marquee_36s_linear_infinite] items-center gap-12 pr-12 hover:[animation-play-state:paused] motion-reduce:animate-none sm:gap-16 sm:pr-16">
          {[...LOGOS, ...LOGOS].map((logo, i) => (
            <li key={i} className="flex shrink-0 items-center" aria-hidden={i >= LOGOS.length}>
              <Image
                alt={logo.alt}
                className="h-9 w-auto opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0 sm:h-10"
                height={40}
                src={logo.src}
                unoptimized
                width={140}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
