"use client";

/* eslint-disable @next/next/no-img-element */
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { useRef, useState } from "react";
import {
  type SimpleIcon,
  siCloudflare,
  siDocker,
  siFilament,
  siGo,
  siLaravel,
  siMysql,
  siNextdotjs,
  siNginx,
  siPostgresql,
  siPrisma,
  siTailwindcss,
  siTypescript,
  siUbuntu,
} from "simple-icons";
import { LayerStack } from "@/components/layer-stack";
import { ProjectGallery } from "@/components/project-gallery";
import { buttonVariants } from "@/components/ui/button";
import type { Dictionary } from "@/content/profile";
import { cn } from "@/lib/utils";

type Props = { projects: Dictionary["projects"]["items"]; flowLabel: string };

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
  "Tailwind CSS": siTailwindcss,
  Nginx: siNginx,
  "Go Fiber": siGo,
  Ubuntu: siUbuntu,
  Cloudflare: siCloudflare,
};

export function ProjectFan({ projects, flowLabel }: Props) {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(-1);
  const [dir, setDir] = useState(1);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const detail = useRef<HTMLDivElement>(null);

  function choose(i: number, scroll = true) {
    if (i === active) return;
    const show = () => {
      setPrevious(active);
      setActive(i);
    };
    // Posisi awal panel diatur dulu, baru panel diaktifkan di frame berikutnya.
    setDir(i > active ? 1 : -1);
    requestAnimationFrame(() => requestAnimationFrame(show));
    if (!scroll) return;
    // Kalau judul panel detail tidak terlihat sama sekali, geser secukupnya supaya perubahannya kelihatan.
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

  return (
    <div style={{ "--dir": dir } as React.CSSProperties}>
      <div className="fan" onKeyDown={onKeyDown}>
        {projects.map((item, i) => (
          <button
            key={item.name}
            ref={(el) => {
              cards.current[i] = el;
            }}
            type="button"
            aria-pressed={i === active}
            aria-controls="project-detail"
            onClick={() => choose(i)}
            className="fan-card surface"
            // --o adalah jarak kartu dari tengah kipas.
            style={{ "--o": i - (projects.length - 1) / 2, zIndex: i === active ? 10 : i + 1 } as React.CSSProperties}
          >
            <span className="fan-face">
              {item.images ? (
                <img src={"thumb" in item.images[0] ? item.images[0].thumb : item.images[0].src} alt="" loading="lazy" className="size-full object-cover object-left-top" />
              ) : (
                <span className="flex size-full flex-col justify-center gap-2 p-3 md:p-5">
                  {item.flow.map((step) => (
                    <span key={step} className="rounded-lg border bg-card px-2 py-1.5 font-mono text-[0.7rem] md:text-sm">{step}</span>
                  ))}
                </span>
              )}
            </span>
            <span className="block min-h-0 flex-1 overflow-hidden p-3 md:p-4">
              <span className="line-clamp-2 text-sm leading-tight font-semibold text-pretty md:text-lg">{item.name}</span>
              <span className="mt-1.5 hidden text-sm leading-snug text-muted-foreground lg:line-clamp-2">{item.highlight}</span>
            </span>
          </button>
        ))}
      </div>

      {/* Semua panel ditumpuk di sel grid yang sama: tinggi tetap, pergantian jadi crossfade. */}
      <div ref={detail} id="project-detail" aria-live="polite" className="mt-10 grid">
        {projects.map((project, i) => (
          <article
            key={project.name}
            inert={i !== active}
            data-state={i === active ? "active" : i === previous ? "leave" : "idle"}
            className={cn(
              "project-detail surface grid self-start overflow-hidden rounded-3xl bg-card [grid-area:1/1] lg:self-stretch",
              project.images ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-2",
            )}
          >
            <div className="flex flex-col p-7 md:p-10">
              <h3 className="text-3xl font-semibold tracking-tight">{project.name}</h3>
              {"meta" in project && <p className="mt-2 text-sm font-medium text-muted-foreground">{project.meta}</p>}
              <p className="mt-4 max-w-[65ch] leading-relaxed text-muted-foreground">{project.summary}</p>
              <p className="mt-5 text-lg font-medium text-primary">{project.highlight}</p>
              {project.link && (
                <a href={project.link.href} target="_blank" rel="noopener" className={cn(buttonVariants({ variant: "outline" }), "mt-6 h-11 self-start px-5")}>
                  {project.link.text} <ArrowUpRightIcon />
                </a>
              )}
              <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                {project.stack.map((tech) => {
                  const logo = logos[tech];
                  return (
                    <li key={tech} className="flex items-center gap-1.5 rounded-lg border bg-muted px-2.5 py-1 font-mono text-xs">
                      {logo && (
                        <svg viewBox="0 0 24 24" aria-hidden className="size-3.5 fill-current">
                          <path d={logo.path} />
                        </svg>
                      )}
                      {tech}
                    </li>
                  );
                })}
              </ul>
            </div>
            {project.images ? (
              <ProjectGallery images={project.images} url={project.link?.href} />
            ) : (
              <LayerStack steps={project.flow} label={flowLabel} />
            )}
          </article>
        ))}
      </div>

    </div>
  );
}
