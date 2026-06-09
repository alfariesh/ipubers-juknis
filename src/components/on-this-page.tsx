"use client";

import {FloatingToc} from "@heroui-pro/react";
import {useEffect, useState} from "react";

export interface TocSection {
  id: string;
  label: string;
}

export function OnThisPage({sections}: {sections: readonly TocSection[]}) {
  const [active, setActive] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) setActive(visible[0].target.id);
      },
      {rootMargin: "-15% 0px -70% 0px", threshold: 0},
    );

    sections.forEach((section) => {
      const el = document.getElementById(section.id);

      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({behavior: "smooth", block: "start"});
    setActive(id);
  };

  if (sections.length < 2) return null;

  return (
    // FloatingToc ships no positioning of its own — it must live in a positioned
    // wrapper. Without `fixed` it renders static at the bottom of the article, and
    // React Aria focusing its trigger after navigation scrolls the page to it
    // (page lands mid-content). Fixed positioning makes it a real right rail and
    // prevents the focus-driven scroll jump.
    <div className="fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 lg:block">
      <FloatingToc placement="right">
        <FloatingToc.Trigger>
          {sections.map((section) => (
            <FloatingToc.Bar key={section.id} active={active === section.id} />
          ))}
        </FloatingToc.Trigger>
        <FloatingToc.Content>
          <span className="text-muted px-2 pb-1 text-[11px] font-semibold tracking-wide uppercase">
            Di halaman ini
          </span>
          {sections.map((section) => (
            <FloatingToc.Item
              key={section.id}
              active={active === section.id}
              onClick={() => scrollTo(section.id)}
            >
              {section.label}
            </FloatingToc.Item>
          ))}
        </FloatingToc.Content>
      </FloatingToc>
    </div>
  );
}
