"use client";

/* eslint-disable @next/next/no-img-element */
import { LockSimpleIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type Image = { src: string; label: string; alt: string; full?: string };
type Props = { images: Image[]; url?: string };

export function ProjectGallery({ images, url }: Props) {
  const [index, setIndex] = useState(0);
  const [scrollTime, setScrollTime] = useState(6);
  const image = images[index];
  const address = url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : "";

  return (
    <div className="flex min-w-0 flex-col justify-center gap-3 p-4 md:p-6">
      <div className="group block overflow-hidden rounded-xl border bg-muted">
        {address && (
          <div className="flex items-center gap-2 border-b bg-card px-3 py-2 font-mono text-xs text-muted-foreground">
            <LockSimpleIcon className="size-3.5 shrink-0" />
            <span className="truncate">{address}</span>
          </div>
        )}
        <img
          src={image.full ?? image.src}
          alt={image.alt}
          loading="lazy"
          width={1400}
          height={700}
          // Halaman yang lebih panjang digeser lebih lama supaya kecepatannya sama.
          onLoad={(e) => image.full && setScrollTime((e.currentTarget.naturalHeight / e.currentTarget.naturalWidth) * 3.5)}
          style={{ "--scroll-time": `${scrollTime}s` } as React.CSSProperties}
          className={cn(
            "aspect-[2/1] w-full object-cover object-top",
            // Saat kursor di atas gambar, halaman penuh digeser pelan sampai bawah, lalu kembali cepat.
            image.full &&
              "transition-[object-position] duration-700 ease-in-out group-hover:object-bottom group-hover:[transition-duration:var(--scroll-time)] motion-reduce:transition-none",
          )}
        />
      </div>
      {images.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {images.map((item, i) => (
            <button
              key={item.src}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={cn("min-h-11 cursor-pointer rounded-lg border px-4 text-sm transition-colors", i === index ? "bg-primary text-primary-foreground" : "hover:bg-muted")}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
