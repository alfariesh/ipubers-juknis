"use client";

import type {SearchEntry} from "../data/types";
import type {ReactNode} from "react";

import {useRouter} from "next/navigation";
import {useCallback, useEffect, useState} from "react";

import {KbSearchDialog} from "./kb-search-dialog";
import {SiteFooter} from "./site-footer";
import {SiteHeader} from "./site-header";

export function SiteShell({children}: {children: ReactNode}) {
  const router = useRouter();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isMac =
        typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);
      const metaPressed = isMac ? event.metaKey : event.ctrlKey;

      if (metaPressed && (event.key === "k" || event.key === "K")) {
        event.preventDefault();
        setIsSearchOpen((open) => !open);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSelect = useCallback(
    (entry: SearchEntry) => {
      setIsSearchOpen(false);
      router.push(entry.href);
    },
    [router],
  );

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader onSearch={() => setIsSearchOpen(true)} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <KbSearchDialog
        isOpen={isSearchOpen}
        onOpenChange={setIsSearchOpen}
        onSelect={handleSelect}
      />
    </div>
  );
}
