"use client";

import { ArrowUpRightIcon, GithubLogoIcon } from "@phosphor-icons/react";
import { useState } from "react";
import type { OtherProjectItem } from "@/content/profile";
import { cn } from "@/lib/utils";

type Props = {
  items: OtherProjectItem[];
  labels: {
    repoLabel: string;
    liveLabel: string;
  };
};

/**
 * Kinetic Curtains: pita tipografi penuh tanpa kotak kartu.
 * Saat aktif atau di-hover, tirai warna menyapu dari bawah (clip-path),
 * menampilkan detail lengkap, tautan GitHub/live (bila publik), dan ticker stack.
 */
export function InfraShowcase({ items, labels }: Props) {
  const [active, setActive] = useState(0);

  function select(index: number) {
    if (index === active) return;
    setActive(index);
  }

  return (
    <div className="mt-10 border-t">
      {items.map((item, i) => {
        const isOpen = i === active;
        return (
          <div
            key={item.name}
            onMouseEnter={() => select(i)}
            className={cn(
              "curtain-band relative overflow-hidden border-b transition-colors",
              isOpen && "curtain-open",
            )}
          >
            {/* Tirai warna menyapu halus dari bawah saat pita aktif */}
            <div aria-hidden="true" className="curtain-fill" />

            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => select(i)}
              className="relative z-10 flex w-full cursor-pointer flex-col gap-2 px-3 py-5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:px-6 md:flex-row md:items-baseline md:justify-between md:py-7"
            >
              <span className="flex items-baseline gap-4 sm:gap-7">
                <span
                  className={cn(
                    "font-mono text-sm font-semibold tabular-nums transition-colors duration-300",
                    isOpen ? "text-primary-foreground/80" : "text-primary",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "text-xl font-semibold tracking-tight transition-all duration-300 sm:text-2xl md:text-3xl",
                    isOpen ? "translate-x-1.5 text-primary-foreground" : "text-foreground",
                  )}
                >
                  {item.name}
                </span>
              </span>

              <span
                className={cn(
                  "flex shrink-0 items-center gap-3 pl-8 font-mono text-xs tabular-nums transition-colors duration-300 md:pl-4",
                  isOpen ? "text-primary-foreground/85" : "text-muted-foreground",
                )}
              >
                <span>{item.meta}</span>
                <ArrowUpRightIcon
                  aria-hidden="true"
                  className={cn("size-5 transition-transform duration-300", isOpen && "rotate-45")}
                />
              </span>
            </button>

            <div
              className={cn(
                "relative z-10 grid transition-[grid-template-rows] duration-400 ease-out",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <div className="px-3 pb-7 sm:px-6 sm:pl-[4.75rem]">
                  <p className="max-w-[68ch] text-base leading-relaxed text-primary-foreground/92">
                    {item.summary}
                  </p>

                  {(item.repoUrl || item.liveUrl) && (
                    <div className="mt-5 flex flex-wrap gap-2.5">
                      {item.repoUrl && (
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-primary-foreground/30 bg-primary-foreground/12 px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/22 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
                        >
                          <GithubLogoIcon aria-hidden="true" className="size-4" />
                          <span>{labels.repoLabel}</span>
                          <ArrowUpRightIcon aria-hidden="true" className="size-4" />
                        </a>
                      )}
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary-foreground px-4 py-2 text-sm font-medium text-primary transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
                        >
                          <span>{labels.liveLabel}</span>
                          <ArrowUpRightIcon aria-hidden="true" className="size-4" />
                        </a>
                      )}
                    </div>
                  )}

                  {/* Pita ticker spesifikasi berjalan mulus di dalam tirai aktif */}
                  <div className="mt-5 overflow-hidden border-t border-primary-foreground/20 pt-3">
                    <div className="curtain-ticker flex w-max gap-6 font-mono text-xs tracking-wide text-primary-foreground/85 uppercase">
                      {[0, 1, 2].map((copy) => (
                        <span
                          key={copy}
                          aria-hidden={copy > 0}
                          className="flex shrink-0 items-center gap-6"
                        >
                          {item.stack.map((tech) => (
                            <span key={tech} className="whitespace-nowrap">
                              {tech}  /
                            </span>
                          ))}
                          <span className="whitespace-nowrap">{item.metric}  /</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
