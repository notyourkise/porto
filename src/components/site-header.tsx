"use client";

import { DownloadSimpleIcon, ListIcon, XIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import type { Dictionary, Locale } from "@/content/profile";
import { cn } from "@/lib/utils";

type Props = {
  shortName: string;
  cv: string;
  lang: Locale;
  other: Locale;
  navLabel: string;
  menuLabel: string;
  switchLabel: string;
  themeLabel: Dictionary["themeLabel"];
  nav: Dictionary["nav"];
};

const sectionIds = ["projects", "tools", "experience", "about", "contact"] as const;

export function SiteHeader({
  shortName,
  cv,
  lang,
  other,
  navLabel,
  menuLabel,
  switchLabel,
  themeLabel,
  nav,
}: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  const links = [
    { id: "projects", label: nav.projects },
    { id: "tools", label: nav.tools },
    { id: "experience", label: nav.experience },
    { id: "about", label: nav.about },
    { id: "contact", label: nav.contact },
  ];

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const switchHref = active ? `/${other}/#${active}` : `/${other}/`;

  return (
    <header className="sticky top-4 z-30 mt-4 px-3 md:top-6 md:mt-6">
      <div className="glass mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 rounded-2xl pr-2.5 pl-4 md:h-[4.5rem] md:pr-4 md:pl-7">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center rounded-lg px-1 text-lg font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:text-xl"
        >
          {shortName}
        </a>

        <div className="flex items-center gap-1">
          <nav aria-label={navLabel} className="mr-2 hidden gap-1 text-base text-muted-foreground md:flex">
            {links.map((item) => {
              const isCurrent = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isCurrent ? "location" : undefined}
                  className={cn("nav-link", isCurrent && "nav-link-active")}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Muat ulang penuh agar atribut lang dan tema diterapkan sejak awal, sambil mempertahankan hash section. */}
          <a
            href={switchHref}
            hrefLang={other}
            aria-label={switchLabel}
            className={cn(
              buttonVariants({ variant: "ghost", size: "lg" }),
              "h-11 min-w-11 px-2.5 font-mono text-sm uppercase",
            )}
          >
            <span className="sr-only">{lang} → </span>
            {other}
          </a>

          <ThemeToggle labels={themeLabel} />

          <Button
            variant="ghost"
            size="icon-lg"
            className="size-11 md:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={menuLabel}
          >
            {open ? <XIcon aria-hidden="true" className="size-5" /> : <ListIcon aria-hidden="true" className="size-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label={navLabel}
          className="glass mx-auto mt-2 flex max-w-5xl flex-col gap-1 rounded-2xl p-3 md:hidden"
        >
          {links.map((item) => {
            const isCurrent = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isCurrent ? "location" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex min-h-11 items-center rounded-xl px-4 text-base font-medium transition-colors",
                  isCurrent ? "bg-primary/12 text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {item.label}
              </a>
            );
          })}
          {cv && (
            <a
              href={cv}
              download="CV-Muhammad-Fikri-Haikal-Ariadma.pdf"
              onClick={() => setOpen(false)}
              className={cn(buttonVariants({ variant: "outline" }), "mt-1 h-11 justify-center rounded-xl")}
            >
              <DownloadSimpleIcon aria-hidden="true" /> {nav.cv}
            </a>
          )}
        </nav>
      )}
    </header>
  );
}
