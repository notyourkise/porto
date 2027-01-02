"use client";

import {
  BroadcastIcon,
  BrowserIcon,
  CheckIcon,
  GitBranchIcon,
  HardDrivesIcon,
  NetworkIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react";
import { useState } from "react";
import type { ServiceItem } from "@/content/profile";
import { cn } from "@/lib/utils";

type Props = {
  items: ServiceItem[];
};

const capabilityIcons = [
  BrowserIcon,
  NetworkIcon,
  HardDrivesIcon,
  BroadcastIcon,
  GitBranchIcon,
  ShieldCheckIcon,
];

/**
 * Interactive Matrix Wall: grid arsitektural 3x2 bergaris tipis
 * dengan blok sorotan yang meluncur mulus mengikuti sel aktif.
 */
export function CapabilitiesShowcase({ items }: Props) {
  const [active, setActive] = useState(0);

  return (
    <div className="relative mt-10 border-t border-l">
      {/* Blok sorotan yang meluncur mulus mengikuti sel aktif pada desktop 3x2 */}
      <div
        aria-hidden="true"
        style={
          {
            "--col": active % 3,
            "--row": Math.floor(active / 3),
          } as React.CSSProperties
        }
        className="matrix-highlight pointer-events-none hidden lg:block"
      />

      <ul className="grid sm:grid-cols-2 lg:auto-rows-fr lg:grid-cols-3">
        {items.map((item, i) => {
          const Icon = capabilityIcons[i % capabilityIcons.length];
          const isCurrent = i === active;
          return (
            <li key={item.name} className="relative border-r border-b">
              <button
                type="button"
                aria-pressed={isCurrent}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={cn(
                  "relative z-10 flex h-full w-full cursor-pointer flex-col p-6 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:p-7",
                  isCurrent && "bg-primary/[0.06] lg:bg-transparent",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2.5">
                    <Icon
                      aria-hidden="true"
                      weight="duotone"
                      className={cn(
                        "size-6 transition-transform duration-300",
                        isCurrent ? "scale-110 text-primary" : "text-muted-foreground",
                      )}
                    />
                    <span className="font-mono text-[0.72rem] font-semibold tracking-wider text-primary tabular-nums">
                      {String(i + 1).padStart(2, "0")} · {item.tag}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-0.5 w-6 transition-all duration-300",
                      isCurrent ? "w-10 bg-primary" : "bg-border",
                    )}
                  />
                </div>

                <h3 className="mt-5 text-xl font-semibold tracking-tight">{item.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>

                <ul className="mt-5 space-y-1.5 text-xs text-foreground/85">
                  {item.deliverables.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <CheckIcon aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-primary" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-auto pt-5 font-mono text-[0.72rem] text-muted-foreground">
                  {item.stack.join("  ·  ")}
                </p>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
