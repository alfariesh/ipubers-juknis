import type {PolicyPage} from "@/data/types";
import type {ReactNode} from "react";

import Link from "next/link";

import {ContentBlock} from "./content-block";
import {OnThisPage} from "./on-this-page";

export interface ArticleHeaderProps {
  eyebrow?: string;
  eyebrowHref?: string;
  title: string;
  subtitle?: string;
}

export function ArticleHeader({eyebrow, eyebrowHref, title, subtitle}: ArticleHeaderProps) {
  return (
    <header className="mb-10">
      {eyebrow ? (
        eyebrowHref ? (
          <Link
            className="text-accent text-sm font-medium no-underline hover:underline"
            href={eyebrowHref}
          >
            {eyebrow}
          </Link>
        ) : (
          <span className="text-accent text-sm font-medium">{eyebrow}</span>
        )
      ) : null}
      <h1 className="text-foreground mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h1>
      {subtitle ? (
        <p className="text-muted mt-4 max-w-2xl text-lg leading-relaxed text-pretty">{subtitle}</p>
      ) : null}
    </header>
  );
}

export interface ArticleContainerProps {
  children: ReactNode;
  /** Max content width. Defaults to a comfortable reading measure. */
  width?: "prose" | "wide";
  className?: string;
}

export function ArticleContainer({children, width = "prose", className}: ArticleContainerProps) {
  const max = width === "wide" ? "max-w-5xl" : "max-w-3xl";

  return (
    <div className={`mx-auto w-full ${max} px-4 pt-12 pb-8 sm:px-6 ${className ?? ""}`}>
      {children}
    </div>
  );
}

/** Renders a data-driven policy/reference article with anchored sections and a floating TOC. */
export function PolicyArticle({page, eyebrow, eyebrowHref}: {page: PolicyPage} & Partial<ArticleHeaderProps>) {
  const toc = page.sections.map((section) => ({id: section.id, label: section.heading}));

  return (
    <ArticleContainer>
      <ArticleHeader
        eyebrow={eyebrow}
        eyebrowHref={eyebrowHref}
        subtitle={page.subtitle}
        title={page.title}
      />
      <div className="flex flex-col gap-12">
        {page.sections.map((section) => (
          <section key={section.id} className="scroll-mt-24" id={section.id}>
            <h2 className="text-foreground border-separator/60 mb-4 border-b pb-2 text-xl font-semibold tracking-tight">
              {section.heading}
            </h2>
            {section.intro ? (
              <p className="text-muted mb-5 text-base leading-relaxed">{section.intro}</p>
            ) : null}
            <div className="flex flex-col gap-4">
              {section.blocks.map((block, i) => (
                <ContentBlock key={i} block={block} />
              ))}
            </div>
          </section>
        ))}
      </div>
      <OnThisPage sections={toc} />
    </ArticleContainer>
  );
}
