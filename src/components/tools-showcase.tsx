"use client";

import {
  BroadcastIcon,
  DevicesIcon,
  VideoCameraIcon,
  WifiHighIcon,
} from "@phosphor-icons/react";
import { useState } from "react";
import {
  type SimpleIcon,
  siCaddy,
  siCelery,
  siCheckmk,
  siCloudflare,
  siDocker,
  siFastapi,
  siFilament,
  siGit,
  siGithub,
  siGithubactions,
  siGo,
  siGoogle,
  siJavascript,
  siKalilinux,
  siLaravel,
  siLinux,
  siMikrotik,
  siMysql,
  siNextdotjs,
  siNginx,
  siPhp,
  siPostgresql,
  siPrisma,
  siProxmox,
  siPython,
  siReact,
  siRedis,
  siRobloxstudio,
  siSqlalchemy,
  siStreamlit,
  siTailwindcss,
  siTypescript,
  siUbuntu,
  siVite,
  siWireguard,
} from "simple-icons";
import type { Dictionary } from "@/content/profile";
import { cn } from "@/lib/utils";

type CategoryId = "backend" | "infra" | "network" | "database" | "frontend" | "devops";

type ToolEntry = {
  name: string;
  category: CategoryId;
  icon?: SimpleIcon;
  fallback?: "mdm" | "mediamtx" | "wifiman" | "gnet";
};

const DARK_MODE_OVERRIDES: Record<string, string> = {
  "000000": "var(--primary)",
  "181717": "var(--primary)",
  "293239": "var(--primary)",
  "2D3748": "var(--primary)",
  "88171A": "#E05257",
};

const LIGHT_MODE_OVERRIDES: Record<string, string> = {
  F7DF1E: "#B45309",
  FCC624: "#B45309",
  FDAE4B: "#C2690A",
  "61DAFB": "#0284C7",
  "15D1A0": "#0D9473",
};

const TOOL_CATALOG: ToolEntry[] = [
  // Backend
  { name: "Go / Go Fiber", category: "backend", icon: siGo },
  { name: "Laravel", category: "backend", icon: siLaravel },
  { name: "Filament", category: "backend", icon: siFilament },
  { name: "PHP", category: "backend", icon: siPhp },
  { name: "Python", category: "backend", icon: siPython },
  { name: "FastAPI", category: "backend", icon: siFastapi },
  { name: "Celery", category: "backend", icon: siCelery },

  // Infrastruktur
  { name: "Linux", category: "infra", icon: siLinux },
  { name: "Ubuntu Server", category: "infra", icon: siUbuntu },
  { name: "Docker", category: "infra", icon: siDocker },
  { name: "Nginx", category: "infra", icon: siNginx },
  { name: "Caddy 2", category: "infra", icon: siCaddy },
  { name: "Cloudflare", category: "infra", icon: siCloudflare },
  { name: "Proxmox", category: "infra", icon: siProxmox },

  // Jaringan & Monitoring
  { name: "MikroTik", category: "network", icon: siMikrotik },
  { name: "Checkmk", category: "network", icon: siCheckmk },
  { name: "WireGuard", category: "network", icon: siWireguard },
  { name: "Headwind MDM", category: "network", fallback: "mdm" },
  { name: "MediaMTX", category: "network", fallback: "mediamtx" },
  { name: "WiFiman", category: "network", fallback: "wifiman" },
  { name: "G-NetTrack Lite", category: "network", fallback: "gnet" },

  // Basis Data
  { name: "PostgreSQL", category: "database", icon: siPostgresql },
  { name: "MySQL", category: "database", icon: siMysql },
  { name: "Redis", category: "database", icon: siRedis },
  { name: "Prisma", category: "database", icon: siPrisma },
  { name: "SQLAlchemy", category: "database", icon: siSqlalchemy },

  // Frontend
  { name: "Next.js", category: "frontend", icon: siNextdotjs },
  { name: "React", category: "frontend", icon: siReact },
  { name: "TypeScript", category: "frontend", icon: siTypescript },
  { name: "JavaScript", category: "frontend", icon: siJavascript },
  { name: "Tailwind CSS", category: "frontend", icon: siTailwindcss },
  { name: "Vite", category: "frontend", icon: siVite },

  // DevOps, Keamanan & Lainnya
  { name: "Git", category: "devops", icon: siGit },
  { name: "GitHub", category: "devops", icon: siGithub },
  { name: "GitHub Actions", category: "devops", icon: siGithubactions },
  { name: "Kali Linux", category: "devops", icon: siKalilinux },
  { name: "Google OAuth 2.0", category: "devops", icon: siGoogle },
  { name: "Streamlit", category: "devops", icon: siStreamlit },
  { name: "Roblox Studio", category: "devops", icon: siRobloxstudio },
];

const CATEGORY_ORDER: CategoryId[] = [
  "backend",
  "infra",
  "network",
  "database",
  "frontend",
  "devops",
];

// Distribusi selang-seling agar setiap kategori tampil seimbang di kedua jalur stream.
const LANE_TOP = TOOL_CATALOG.filter((_, idx) => idx % 2 === 0);
const LANE_BOTTOM = TOOL_CATALOG.filter((_, idx) => idx % 2 === 1);

function ToolIcon({ tool, className }: { tool: ToolEntry; className?: string }) {
  if (tool.icon) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5 shrink-0 fill-current", className)}>
        <path d={tool.icon.path} />
      </svg>
    );
  }
  const cls = cn("size-5 shrink-0", className);
  if (tool.fallback === "mdm") return <DevicesIcon aria-hidden="true" weight="duotone" className={cls} />;
  if (tool.fallback === "mediamtx") return <VideoCameraIcon aria-hidden="true" weight="duotone" className={cls} />;
  if (tool.fallback === "wifiman") return <WifiHighIcon aria-hidden="true" weight="duotone" className={cls} />;
  return <BroadcastIcon aria-hidden="true" weight="duotone" className={cls} />;
}

function getBrandStyle(tool: ToolEntry): React.CSSProperties {
  if (!tool.icon) {
    return {
      "--brand-light": "var(--primary)",
      "--brand-dark": "var(--primary)",
    } as React.CSSProperties;
  }
  const hex = tool.icon.hex.toUpperCase();
  return {
    "--brand-light": LIGHT_MODE_OVERRIDES[hex] ?? `#${hex}`,
    "--brand-dark": DARK_MODE_OVERRIDES[hex] ?? `#${hex}`,
  } as React.CSSProperties;
}

type Props = {
  labels: Dictionary["toolsSection"];
};

export function ToolsShowcase({ labels }: Props) {
  const [category, setCategory] = useState<CategoryId | "all">("all");

  return (
    <div className="mt-6">
      <p className="max-w-[68ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
        {labels.summary}
      </p>

      {/* Filter Kategori Interaktif — menyorot kategori terpilih di kedua jalur stream */}
      <div className="mt-7 flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={category === "all"}
          onClick={() => setCategory("all")}
          className={cn(
            "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            category === "all"
              ? "border-primary bg-primary text-primary-foreground"
              : "bg-background text-muted-foreground hover:bg-muted hover:text-foreground",
          )}
        >
          <span>{labels.allLabel}</span>
          <span className="font-mono text-xs opacity-80 tabular-nums">{TOOL_CATALOG.length}</span>
        </button>

        {CATEGORY_ORDER.map((cat) => {
          const count = TOOL_CATALOG.filter((t) => t.category === cat).length;
          const selected = category === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={selected}
              onClick={() => setCategory(cat)}
              className={cn(
                "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-background text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <span>{labels.categories[cat]}</span>
              <span className="font-mono text-xs opacity-80 tabular-nums">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Dual-Lane Stream: dua jalur stream berlawanan arah dengan sorotan kategori */}
      <div className="mt-6 space-y-3 border-y py-6">
        {[
          { list: LANE_TOP, reverse: false },
          { list: LANE_BOTTOM, reverse: true },
        ].map(({ list, reverse }, laneIdx) => (
          <div key={laneIdx} className="marquee overflow-hidden py-1">
            <div
              className={cn(
                "flex w-max",
                reverse ? "stream-track-reverse" : "stream-track-forward",
              )}
            >
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-3 pr-3">
                  {list.map((tool) => {
                    const matches = category === "all" || tool.category === category;
                    const spotlight = category !== "all" && matches;
                    return (
                      <li
                        key={`${copy}-${tool.name}`}
                        style={getBrandStyle(tool)}
                        className={cn(
                          "tool-stream-pill flex items-center gap-2.5 border px-4 py-3 whitespace-nowrap transition-all duration-300",
                          matches
                            ? "border-border bg-card/85 opacity-100"
                            : "border-border/40 bg-transparent opacity-28",
                          spotlight && "tool-stream-spotlight",
                        )}
                      >
                        <span className="tool-stream-icon">
                          <ToolIcon tool={tool} className="size-5" />
                        </span>
                        <span className="font-mono text-xs font-medium sm:text-sm">
                          {tool.name}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
