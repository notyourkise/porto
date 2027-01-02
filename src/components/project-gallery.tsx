"use client";

/* eslint-disable @next/next/no-img-element */
import { ArrowsVerticalIcon, LockSimpleIcon } from "@phosphor-icons/react";
import { useState } from "react";
import type { ProjectImage } from "@/content/profile";
import { cn } from "@/lib/utils";

type Props = {
  images: ProjectImage[];
  url?: string;
  scrollHint: string;
};

export function ProjectGallery({ images, url, scrollHint }: Props) {
  const [index, setIndex] = useState(0);
  const [scrollTime, setScrollTime] = useState(6);
  const image = images[index];
  const address = url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : "";

  return (
    <div className="flex min-w-0 flex-col justify-center gap-3 p-4 md:p-6">
      <div className="group block overflow-hidden rounded-xl border bg-muted">
        {address && (
          <div className="flex items-center justify-between gap-2 border-b bg-card px-3 py-2 font-mono text-xs text-muted-foreground">
            <span className="flex min-w-0 items-center gap-2">
              <LockSimpleIcon aria-hidden="true" className="size-3.5 shrink-0" />
              <span className="truncate">{address}</span>
            </span>
            {image.full && (
              <span className="hidden shrink-0 items-center gap-1 text-[0.7rem] text-primary sm:inline-flex">
                <ArrowsVerticalIcon aria-hidden="true" className="size-3.5" />
                Scroll
              </span>
            )}
          </div>
        )}

        {image.full ? (
          <div className="project-scroll-viewport aspect-[2/1] w-full overflow-y-auto overscroll-contain md:overflow-hidden">
            <img
              src={image.full}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              width={1000}
              height={2000}
              onLoad={(e) =>
                setScrollTime(
                  Math.max(4, (e.currentTarget.naturalHeight / e.currentTarget.naturalWidth) * 3.2),
                )
              }
              style={{ "--scroll-time": `${scrollTime}s` } as React.CSSProperties}
              className="project-full-img w-full md:aspect-[2/1] md:object-cover md:object-top md:transition-[object-position] md:duration-700 md:ease-in-out md:group-hover:object-bottom md:group-hover:[transition-duration:var(--scroll-time)] motion-reduce:transition-none"
            />
          </div>
        ) : (
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            width={1400}
            height={700}
            className="aspect-[2/1] w-full object-cover object-top"
          />
        )}
      </div>

      {image.full && (
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <ArrowsVerticalIcon aria-hidden="true" className="size-3.5 shrink-0 text-primary" />
          <span>{scrollHint}</span>
        </p>
      )}

      {images.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {images.map((item, i) => (
            <button
              key={item.src}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={cn(
                "min-h-11 cursor-pointer rounded-lg border px-4 text-sm transition-colors",
                i === index ? "bg-primary text-primary-foreground" : "hover:bg-muted",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
