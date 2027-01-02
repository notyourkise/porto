"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { playThrow } from "@/components/deck-animations";
import { cn } from "@/lib/utils";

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

  const nextSlide = () => show((index + 1) % photos.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={labels.label}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(event) => setHeld(event.target.matches(":focus-visible"))}
      onBlur={() => setHeld(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") show((index + photos.length - 1) % photos.length);
        if (event.key === "ArrowRight") nextSlide();
      }}
    >
      <span className="sr-only" aria-live="polite">
        {`${labels.show} ${index + 1} ${labels.of} ${photos.length}: ${photos[index].alt}`}
      </span>

      {/* Tumpukan kartu: --d adalah jarak tiap foto dari kartu paling depan. */}
      <div className="deck [perspective:1100px]">
        <div
          ref={deck}
          data-tilt
          onClick={nextSlide}
          title={labels.nextHint}
          className="tilt relative aspect-[4/5] cursor-pointer"
        >
          {photos.map((photo, i) => {
            const depth = (i - index + photos.length) % photos.length;
            return (
              <div
                key={photo.src}
                aria-roledescription="slide"
                aria-hidden={depth !== 0}
                className="deck-card surface rounded-3xl bg-card p-2"
                style={{ "--d": depth, zIndex: photos.length - depth } as React.CSSProperties}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={720}
                  height={900}
                  loading={depth === 0 ? "eager" : "lazy"}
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

      <div className="mt-9 flex items-center justify-center gap-1">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            className="grid size-11 cursor-pointer place-items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            onClick={() => show(i)}
            aria-label={`${labels.show} ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
          >
            <span
              className={cn(
                "h-2.5 rounded-full transition-all duration-200",
                i === index ? "w-7 bg-primary" : "w-2.5 bg-muted-foreground/75 hover:bg-foreground/70",
              )}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
