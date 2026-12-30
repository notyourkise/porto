"use client";

import { useEffect } from "react";

/**
 * Satu listener untuk semua efek kursor. Nilainya ditulis ke variabel CSS,
 * jadi React tidak perlu render ulang.
 * [data-spot] mendapat sorotan cahaya, [data-tilt] miring mengikuti kursor.
 */
export function PointerFx() {
  useEffect(() => {
    const fine = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!fine.matches) return;

    let tilted: HTMLElement | null = null;
    const reset = () => {
      tilted?.style.removeProperty("--rx");
      tilted?.style.removeProperty("--ry");
      tilted = null;
    };

    const move = (event: PointerEvent) => {
      const target = event.target as Element;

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

    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      reset();
    };
  }, []);

  return null;
}
