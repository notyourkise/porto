"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { playThrow } from "@/components/deck-animations";

const MAX_VISIBLE_DEPTH = 2;

type Props = {
  photos: { src: string; alt: string; position: string }[];
  labels: {
    label: string;
    show: string;
    nextHint: string;
    of: string;
  };
};

export function PhotoCarousel({ photos, labels }: Props) {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const deck = useRef<HTMLDivElement>(null);
  const previous = useRef<number | null>(null);

  const show = useCallback(
    (next: number) => {
      if (next === index) return;
      previous.current = index;
      setIndex(next);
    },
    [index],
  );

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
    const timer = setTimeout(() => {
      previous.current = index;
      setIndex((current) => (current + 1) % photos.length);
    }, 5000);
    return () => clearTimeout(timer);
  }, [index, held, photos.length]);

  const prevSlide = () => show((index + photos.length - 1) % photos.length);
  const nextSlide = () => show((index + 1) % photos.length);
  const progressPct = ((index + 1) / photos.length) * 100;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={labels.label}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(event) => setHeld(event.target.matches(":focus-visible"))}
      onBlur={() => setHeld(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") prevSlide();
        if (event.key === "ArrowRight") nextSlide();
      }}
    >
      <span className="sr-only" aria-live="polite">
        {`${labels.show} ${index + 1} ${labels.of} ${photos.length}: ${photos[index].alt}`}
      </span>

      {/* Tumpukan 3 lapis rapi; klik foto untuk lanjut ke foto berikutnya. */}
      <div className="deck [perspective:1100px]">
        <div
          ref={deck}
          data-tilt
          role="button"
          tabIndex={0}
          aria-label={labels.nextHint}
          onClick={nextSlide}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              nextSlide();
            }
          }}
          title={labels.nextHint}
          className="tilt relative aspect-[4/5] cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          {photos.map((photo, i) => {
            const depth = (i - index + photos.length) % photos.length;
            const visibleDepth = Math.min(depth, MAX_VISIBLE_DEPTH);
            const isHidden = depth > MAX_VISIBLE_DEPTH;
            return (
              <div
                key={photo.src}
                aria-roledescription="slide"
                aria-hidden={depth !== 0}
                className="deck-card surface rounded-3xl bg-card p-2"
                style={
                  {
                    "--d": visibleDepth,
                    zIndex: photos.length - depth,
                    opacity: isHidden ? 0 : 1,
                    pointerEvents: depth === 0 ? "auto" : "none",
                  } as React.CSSProperties
                }
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={720}
                  height={900}
                  loading={depth <= 1 ? "eager" : "lazy"}
                  fetchPriority={depth === 0 ? "high" : "auto"}
                  decoding="async"
                  className="size-full rounded-2xl object-cover"
                  style={{ objectPosition: photo.position }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Indikator progress bar ringkas tanpa angka dan tanpa tombol panah */}
      <div className="mt-9 flex items-center justify-center">
        <div className="h-1.5 w-40 overflow-hidden rounded-full bg-muted-foreground/25 sm:w-48">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>
    </section>
  );
}
