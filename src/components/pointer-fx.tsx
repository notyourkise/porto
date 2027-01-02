"use client";

import { useEffect } from "react";

/**
 * Satu listener untuk semua efek kursor dengan throttling requestAnimationFrame
 * agar getBoundingClientRect tidak memicu layout thrashing.
 */
export function PointerFx() {
  useEffect(() => {
    const fine = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!fine.matches) return;

    let tilted: HTMLElement | null = null;
    let raf = 0;
    let pending: PointerEvent | null = null;

    const reset = () => {
      tilted?.style.removeProperty("--rx");
      tilted?.style.removeProperty("--ry");
      tilted = null;
    };

    const flush = () => {
      raf = 0;
      const event = pending;
      pending = null;
      if (!event) return;

      const target = event.target as Element | null;
      if (!target) return;

      const spot = target.closest<HTMLElement>("[data-spot]");
      if (spot) {
        const box = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${event.clientX - box.left}px`);
        spot.style.setProperty("--my", `${event.clientY - box.top}px`);
      }

      const tilt = target.closest<HTMLElement>("[data-tilt]");
      if (tilt !== tilted) reset();
      if (tilt) {
        const box = tilt.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        tilt.style.setProperty("--ry", `${x * 10}deg`);
        tilt.style.setProperty("--rx", `${y * -8}deg`);
        tilted = tilt;
      }
    };

    const move = (event: PointerEvent) => {
      pending = event;
      if (!raf) raf = requestAnimationFrame(flush);
    };

    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      reset();
    };
  }, []);

  return null;
}
