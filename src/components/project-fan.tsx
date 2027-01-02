"use client";

/* eslint-disable @next/next/no-img-element */
import { ArrowUpRightIcon, BrowserIcon, StackIcon } from "@phosphor-icons/react";
import { useRef, useState } from "react";
import {
  type SimpleIcon,
  siDocker,
  siFilament,
  siGithubactions,
  siGo,
  siLaravel,
  siMysql,
  siNextdotjs,
  siNginx,
  siPostgresql,
  siPrisma,
  siTailwindcss,
  siTypescript,
} from "simple-icons";
import { LayerStack } from "@/components/layer-stack";
import { ProjectGallery } from "@/components/project-gallery";
import { buttonVariants } from "@/components/ui/button";
import type { ProjectItem } from "@/content/profile";
import { cn } from "@/lib/utils";

type Props = {
  projects: ProjectItem[];
  flowLabel: string;
  tabs: { preview: string; architecture: string };
  scrollHint: string;
};

// Logo ditampilkan satu warna (currentColor) supaya tidak bertabrakan dengan palet.
const logos: Record<string, SimpleIcon> = {
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  Prisma: siPrisma,
  PostgreSQL: siPostgresql,
  Docker: siDocker,
  "Laravel 12": siLaravel,
  Laravel: siLaravel,
  Filament: siFilament,
  "MySQL 8": siMysql,
  MySQL: siMysql,
  "Tailwind CSS": siTailwindcss,
  Nginx: siNginx,
  "Go Fiber": siGo,
  "GitHub Actions": siGithubactions,
};

export function ProjectFan({ projects, flowLabel, tabs, scrollHint }: Props) {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(-1);
  const [dir, setDir] = useState(1);
  const [viewMode, setViewMode] = useState<Record<string, "preview" | "architecture">>({});
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const detail = useRef<HTMLDivElement>(null);

  function choose(i: number, scroll = true) {
    if (i === active) return;
    const show = () => {
      setPrevious(active);
      setActive(i);
    };
    setDir(i > active ? 1 : -1);
    requestAnimationFrame(() => requestAnimationFrame(show));
    if (!scroll) return;
    const top = detail.current?.getBoundingClientRect().top ?? 0;
    if (top > innerHeight - 80) {
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      scrollBy({ top: top - innerHeight * 0.7, behavior: reduce ? "auto" : "smooth" });
    }
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const move = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = (active + move + projects.length) % projects.length;
    choose(next, false);
    cards.current[next]?.focus();
  }

  function getMode(project: ProjectItem): "preview" | "architecture" {
    const override = viewMode[project.name];
    if (override) return override;
    if (project.defaultView) return project.defaultView;
    return project.images?.length ? "preview" : "architecture";
  }

  return (
    <div style={{ "--dir": dir } as React.CSSProperties}>
      {/* Mobile (<md): strip kartu horizontal scroll-snap yang terbaca penuh tanpa saling menumpuk. */}
      {/* Desktop (md+): kipas kartu interaktif dengan ruang antar-kartu lega. */}
      <div
        role="tablist"
        aria-label={flowLabel}
        className="fan"
        onKeyDown={onKeyDown}
      >
        {projects.map((item, i) => {
          const isSelected = i === active;
          return (
            <button
              key={item.name}
              id={`project-tab-${i}`}
              ref={(el) => {
                cards.current[i] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`project-panel-${i}`}
              onClick={() => choose(i)}
              className="fan-card surface"
              style={
                {
                  "--o": i - (projects.length - 1) / 2,
                  zIndex: isSelected ? 10 : i + 1,
                } as React.CSSProperties
              }
            >
              <span className="fan-face">
                {item.images?.[0] ? (
                  <img
                    src={item.images[0].thumb ?? item.images[0].src}
                    alt=""
                    width={700}
                    height={525}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-left-top"
                  />
                ) : (
                  <span className="flex size-full flex-col justify-center gap-2 p-3 md:p-5">
                    {item.flow.map((step) => (
                      <span
                        key={step}
                        className="rounded-lg border bg-card px-2 py-1.5 font-mono text-[0.7rem] md:text-sm"
                      >
                        {step}
                      </span>
                    ))}
                  </span>
                )}
              </span>
              <span className="block min-h-0 flex-1 overflow-hidden p-3.5 md:p-4">
                <span className="line-clamp-2 text-sm leading-tight font-semibold text-pretty md:text-lg">
                  {item.name}
                </span>
                <span className="mt-1.5 line-clamp-2 text-xs leading-snug text-muted-foreground md:text-sm">
                  {item.highlight}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Semua panel ditumpuk di sel grid yang sama untuk transisi halus. */}
      <div ref={detail} id="project-detail" className="mt-8 grid md:mt-10">
        {projects.map((project, i) => {
          const hasImages = Boolean(project.images?.length);
          const hasFlow = project.flow.length > 0;
          const mode = getMode(project);

          return (
            <article
              key={project.name}
              id={`project-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`project-tab-${i}`}
              inert={i !== active}
              data-state={i === active ? "active" : i === previous ? "leave" : "idle"}
              className="project-detail surface grid self-start overflow-hidden rounded-3xl bg-card [grid-area:1/1] lg:grid-cols-[2fr_3fr] lg:self-stretch"
            >
              <div className="flex flex-col p-6 md:p-10">
                <h3 className="text-3xl font-semibold tracking-tight">{project.name}</h3>
                <p className="mt-2 font-mono text-xs text-muted-foreground tabular-nums md:text-sm">
                  {project.meta}
                </p>
                <p className="mt-4 max-w-[65ch] leading-relaxed text-muted-foreground">{project.summary}</p>
                <p className="mt-5 text-base font-medium text-primary md:text-lg">{project.highlight}</p>

                {project.link && (
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(buttonVariants({ variant: "outline" }), "h-11 px-5")}
                    >
                      {project.link.text} <ArrowUpRightIcon aria-hidden="true" />
                    </a>
                    {project.link.note && (
                      <span className="font-mono text-xs text-muted-foreground">{project.link.note}</span>
                    )}
                  </div>
                )}

                <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                  {project.stack.map((tech) => {
                    const logo = logos[tech];
                    return (
                      <li
                        key={tech}
                        className="flex items-center gap-1.5 rounded-lg border bg-muted px-2.5 py-1 font-mono text-xs"
                      >
                        {logo && (
                          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3.5 fill-current">
                            <path d={logo.path} />
                          </svg>
                        )}
                        {tech}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="flex flex-col border-t bg-muted/25 lg:border-t-0 lg:border-l">
                {hasImages && hasFlow && (
                  <div className="flex items-center justify-end gap-1.5 px-4 pt-4 md:px-6 md:pt-5">
                    <button
                      type="button"
                      aria-pressed={mode === "preview"}
                      onClick={() => setViewMode((prev) => ({ ...prev, [project.name]: "preview" }))}
                      className={cn(
                        "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 text-sm font-medium transition-colors",
                        mode === "preview"
                          ? "border-primary bg-primary text-primary-foreground"
                          : "bg-card text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <BrowserIcon aria-hidden="true" className="size-4" />
                      {tabs.preview}
                    </button>
                    <button
                      type="button"
                      aria-pressed={mode === "architecture"}
                      onClick={() => setViewMode((prev) => ({ ...prev, [project.name]: "architecture" }))}
                      className={cn(
                        "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 text-sm font-medium transition-colors",
                        mode === "architecture"
                          ? "border-primary bg-primary text-primary-foreground"
                          : "bg-card text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <StackIcon aria-hidden="true" className="size-4" />
                      {tabs.architecture}
                    </button>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-center">
                  {mode === "preview" && project.images ? (
                    <ProjectGallery
                      images={project.images}
                      url={project.link?.href}
                      scrollHint={scrollHint}
                    />
                  ) : (
                    <LayerStack steps={project.flow} label={`${flowLabel}: ${project.name}`} />
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
