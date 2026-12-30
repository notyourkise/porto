"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { playThrow } from "@/components/deck-animations";
import { cn } from "@/lib/utils";

type Props = {
  photos: { src: string; alt: string; position: string }[];
  labels: { label: string; show: string };
};

export function PhotoCarousel({ photos, labels }: Props) {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const deck = useRef<HTMLDivElement>(null);
  // Foto sebelumnya, diisi hanya saat pengunjung memilih. null berarti ganti tanpa animasi.
  const previous = useRef<number | null>(null);

  const show = (next: number) => {
    if (next === index) return;
    previous.current = index;
    setIndex(next);
  };

  useLayoutEffect(() => {
    const from = previous.current;
    previous.current = null;
    if (from === null || !deck.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const count = photos.length;
    Array.from(deck.current.children).forEach((card, i) => {
      playThrow(card, (i - from + count) % count, (i - index + count) % count);
    });
  }, [index, photos.length]);

  useEffect(() => {
    if (held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setIndex((current) => (current + 1) % photos.length), 4500);
    return () => clearTimeout(timer);
  }, [index, held, photos.length]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={labels.label}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      // Jeda saat fokus hanya untuk keyboard, supaya klik mouse tidak menahan putaran.
      onFocus={(event) => setHeld(event.target.matches(":focus-visible"))}
      onBlur={() => setHeld(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") show((index + photos.length - 1) % photos.length);
        if (event.key === "ArrowRight") show((index + 1) % photos.length);
      }}
    >
      {/* Tumpukan kartu: --d adalah jarak tiap foto dari kartu paling depan. */}
      <div className="deck [perspective:1100px]">
        <div ref={deck} data-tilt className="tilt relative aspect-[4/5]">
          {photos.map((photo, i) => {
            const depth = (i - index + photos.length) % photos.length;
            return (
              <div
                key={photo.src}
                className="deck-card surface rounded-3xl bg-card p-2"
                style={{ "--d": depth, zIndex: photos.length - depth } as React.CSSProperties}
              >
                <img src={photo.src} alt={photo.alt} aria-hidden={depth !== 0} className="size-full rounded-2xl object-cover" style={{ objectPosition: photo.position }} />
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            className="grid h-11 w-8 cursor-pointer place-items-center"
            onClick={() => show(i)}
            aria-label={`${labels.show} ${i + 1}`}
            aria-current={i === index}
          >
            <span className={cn("h-2 rounded-full transition-all", i === index ? "w-6 bg-primary" : "w-2 bg-muted-foreground/50")} />
          </button>
        ))}
      </div>

    </section>
  );
}
