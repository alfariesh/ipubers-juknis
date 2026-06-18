"use client";

import type {NavGroup} from "../data/types";

import {ChevronDown, Magnifier} from "@gravity-ui/icons";
import {Button, Dropdown, Kbd} from "@heroui/react";
import {Navbar} from "@heroui-pro/react";
import Image from "next/image";
import Link from "next/link";
import {usePathname, useRouter} from "next/navigation";

import {HOME_ITEM, NAV_GROUPS, resolveRoute, STANDALONE_ITEMS} from "../data/navigation";

export interface SiteHeaderProps {
  onSearch: () => void;
}

// Dropdown.Trigger forwards props to a Button at runtime, but its type omits the
// variant prop. Spreading bypasses the JSX excess-property check.
const GHOST_TRIGGER = {variant: "ghost"};

export function SiteHeader({onSearch}: SiteHeaderProps) {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const navigate = (href: string) => router.push(href);

  // Resolve the single active route (longest-prefix match) so a section index
  // like /penyaluran isn't also marked active on every child page.
  const activeHref = resolveRoute(pathname)?.item.href ?? null;
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : href === activeHref;

  const groupActive = (group: NavGroup) => group.items.some((item) => isActive(item.href));

  return (
    <Navbar
      // Width + gutter are pinned to the wide site shell in globals.css
      // (.navbar__header) on every route, matching the footer.
      className="border-separator/60 bg-background border-b"
      navigate={navigate}
      position="sticky"
    >
      <Navbar.Header>
        <Navbar.Brand>
          <Link className="no-underline" href="/">
            <Image
              alt="iPubers"
              className="h-8 w-auto"
              height={32}
              src="/iPubers Logo.svg"
              unoptimized
              width={104}
            />
          </Link>
        </Navbar.Brand>

        <Navbar.Spacer />

        <Navbar.Content className="hidden items-center gap-1 lg:flex">
          {NAV_GROUPS.map((group) => (
            <Dropdown key={group.id}>
              <Dropdown.Trigger
                className="inline-flex items-center h-9 gap-1 px-3 text-sm"
                data-active={groupActive(group) || undefined}
                {...GHOST_TRIGGER}
              >
                <span className={groupActive(group) ? "text-foreground font-medium" : undefined}>
                  {group.label}
                </span>
                <ChevronDown className="text-muted size-3.5" />
              </Dropdown.Trigger>
              <Dropdown.Popover className="w-80" placement="bottom start">
                <Dropdown.Menu
                  aria-label={group.label}
                  onAction={(key) => navigate(String(key))}
                >
                  {group.items.map((item) => {
                    const Icon = item.icon;

                    return (
                      <Dropdown.Item
                        key={item.href}
                        id={item.href}
                        textValue={item.label}
                      >
                        <Icon className="text-muted mt-0.5 size-4 shrink-0" />
                        <div className="flex min-w-0 flex-col">
                          <span className="text-foreground flex items-center gap-1.5 text-sm font-medium">
                            {item.label}
                            {item.badge ? (
                              <span className="bg-accent/15 text-accent rounded-full px-1.5 py-px text-[10px] font-semibold">
                                {item.badge}
                              </span>
                            ) : null}
                          </span>
                          {item.description ? (
                            <span className="text-muted truncate text-xs">{item.description}</span>
                          ) : null}
                        </div>
                      </Dropdown.Item>
                    );
                  })}
                </Dropdown.Menu>
              </Dropdown.Popover>
            </Dropdown>
          ))}

          {STANDALONE_ITEMS.map((item) => (
            <Navbar.Item
              key={item.href}
              className="text-muted data-[current]:text-foreground rounded-lg px-3 py-1.5 text-sm font-medium"
              href={item.href}
              isCurrent={isActive(item.href)}
            >
              {item.label}
            </Navbar.Item>
          ))}
        </Navbar.Content>

        <Navbar.Spacer />

        <Button
          aria-label="Cari di knowledge base"
          className="ml-1 gap-2"
          size="sm"
          variant="outline"
          onPress={onSearch}
        >
          <Magnifier className="size-4" />
          <span className="hidden sm:inline">Cari</span>
          <Kbd className="hidden text-[10px] sm:flex">⌘K</Kbd>
        </Button>

        <Navbar.MenuToggle className="ml-1 lg:hidden" />
      </Navbar.Header>

      <Navbar.Menu className="gap-1">
        <Navbar.MenuItem
          className="text-muted data-[current]:text-foreground py-2 text-sm font-medium"
          href={HOME_ITEM.href}
          isCurrent={isActive("/")}
        >
          {HOME_ITEM.label}
        </Navbar.MenuItem>
        {NAV_GROUPS.map((group) => (
          <div key={group.id} className="mt-3">
            <span className="text-muted px-1 text-[11px] font-semibold tracking-wide uppercase">
              {group.label}
            </span>
            {group.items.map((item) => (
              <Navbar.MenuItem
                key={item.href}
                className="text-muted data-[current]:text-foreground py-2 text-sm"
                href={item.href}
                isCurrent={isActive(item.href)}
              >
                {item.label}
              </Navbar.MenuItem>
            ))}
          </div>
        ))}
        <div className="mt-3">
          {STANDALONE_ITEMS.map((item) => (
            <Navbar.MenuItem
              key={item.href}
              className="text-muted data-[current]:text-foreground py-2 text-sm"
              href={item.href}
              isCurrent={isActive(item.href)}
            >
              {item.label}
            </Navbar.MenuItem>
          ))}
        </div>
      </Navbar.Menu>
    </Navbar>
  );
}
