"use client";

import type {SearchEntry, SearchKind} from "../data/types";

import {Magnifier} from "@gravity-ui/icons";
import {Kbd} from "@heroui/react";
import {Command} from "@heroui-pro/react";

import {SEARCH_INDEX} from "../data/search-index";
import {resolveRoute} from "../data/navigation";

export interface KbSearchDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (entry: SearchEntry) => void;
}

const KIND_ORDER: readonly SearchKind[] = [
  "Penyaluran",
  "Halaman",
  "Glosarium",
  "Kendala",
  "Surat",
];

export function KbSearchDialog({isOpen, onOpenChange, onSelect}: KbSearchDialogProps) {
  const groups = KIND_ORDER.map((kind) => ({
    kind,
    entries: SEARCH_INDEX.filter((entry) => entry.kind === kind),
  })).filter((group) => group.entries.length > 0);

  return (
    <Command>
      <Command.Backdrop isOpen={isOpen} onOpenChange={onOpenChange}>
        <Command.Container>
          <Command.Dialog>
            <Command.InputGroup>
              <Command.InputGroup.Prefix>
                <Magnifier />
              </Command.InputGroup.Prefix>
              <Command.InputGroup.Input placeholder="Cari halaman, istilah, atau kendala…" />
              <Command.InputGroup.ClearButton />
              <Command.InputGroup.Suffix>
                <Kbd className="text-xs">
                  <Kbd.Content>Esc</Kbd.Content>
                </Kbd>
              </Command.InputGroup.Suffix>
            </Command.InputGroup>
            <Command.List
              renderEmptyState={() => (
                <div className="text-muted flex h-16 items-center justify-center text-sm">
                  Tidak ada hasil yang cocok.
                </div>
              )}
            >
              {groups.map((group) => (
                <Command.Group key={group.kind} heading={group.kind}>
                  {group.entries.map((entry) => {
                    const Icon = resolveRoute(entry.href.split("#")[0] ?? entry.href)?.item.icon;

                    return (
                      <Command.Item
                        key={entry.id}
                        textValue={`${entry.title} ${entry.subtitle}`}
                        onAction={() => onSelect(entry)}
                      >
                        {Icon ? <Icon className="text-muted size-4" /> : null}
                        <div className="flex min-w-0 flex-col">
                          <span className="text-foreground truncate text-sm font-medium">
                            {entry.title}
                          </span>
                          <span className="text-muted truncate text-xs">{entry.subtitle}</span>
                        </div>
                      </Command.Item>
                    );
                  })}
                </Command.Group>
              ))}
            </Command.List>
            <Command.Footer className="justify-between [&_kbd]:h-5 [&_kbd]:text-xs">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    <Kbd className="text-xs">
                      <Kbd.Abbr keyValue="up" />
                    </Kbd>
                    <Kbd className="text-xs">
                      <Kbd.Abbr keyValue="down" />
                    </Kbd>
                  </div>
                  <span>Navigasi</span>
                </div>
                <div className="flex items-center gap-2">
                  <Kbd>
                    <Kbd.Abbr keyValue="enter" />
                  </Kbd>
                  <span>Buka</span>
                </div>
              </div>
            </Command.Footer>
          </Command.Dialog>
        </Command.Container>
      </Command.Backdrop>
    </Command>
  );
}
