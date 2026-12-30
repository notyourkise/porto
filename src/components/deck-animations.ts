/** Posisi diam kartu di kedalaman d (0 = paling depan). Harus sama dengan .deck-card di CSS. */
const pose = (d: number): Keyframe => ({
  transform: `translate3d(calc(${d} * var(--step)), ${d * 12}px, ${d * -36}px) rotate(${d * 1.5}deg)`,
  filter: `brightness(${1 - d * 0.14})`,
});

const at = (offset: number, transform: string): Keyframe => ({ offset, transform, filter: "brightness(1)" });

/** Kartu yang tadinya di depan dilempar ke samping, lalu pindah ke belakang. Kartu lain bergeser maju. */
export function playThrow(element: Element, from: number, to: number) {
  const thrown = from === 0 ? [at(0.45, "translate3d(95%, -40px, 90px) rotate(22deg)"), at(0.6, "translate3d(80%, -20px, -180px) rotate(14deg)")] : [];
  element.getAnimations().forEach((animation) => animation.cancel());
  element.animate([pose(from), ...thrown, pose(to)], { duration: 800, easing: "cubic-bezier(0.45, 0, 0.2, 1)" });
}