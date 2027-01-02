const MAX_VISIBLE_DEPTH = 2;

/** Posisi diam kartu di kedalaman d (0 = paling depan). Kartu > 2 disembunyikan rapi di belakang tumpukan. */
const pose = (d: number): Keyframe => {
  const clamped = Math.min(d, MAX_VISIBLE_DEPTH);
  return {
    transform: `translate3d(calc(${clamped} * var(--step)), ${clamped * 12}px, ${clamped * -36}px) rotate(${clamped * 1.5}deg)`,
    filter: `brightness(${1 - clamped * 0.14})`,
    opacity: d > MAX_VISIBLE_DEPTH ? 0 : 1,
  };
};

const at = (offset: number, transform: string, opacity = 1): Keyframe => ({
  offset,
  transform,
  filter: "brightness(1)",
  opacity,
});

/** Kartu yang tadinya di depan dilempar pelan ke samping, lalu meluncur masuk ke belakang tumpukan. */
export function playThrow(element: Element, from: number, to: number) {
  if (from > MAX_VISIBLE_DEPTH && to > MAX_VISIBLE_DEPTH) return;
  const thrown =
    from === 0
      ? [
          at(0.46, "translate3d(88%, -32px, 80px) rotate(16deg)", 0.96),
          at(0.74, "translate3d(68%, -12px, -160px) rotate(9deg)", to > MAX_VISIBLE_DEPTH ? 0 : 0.72),
        ]
      : [];
  element.getAnimations().forEach((animation) => animation.cancel());
  element.animate([pose(from), ...thrown, pose(to)], {
    duration: 1250,
    easing: "cubic-bezier(0.32, 0, 0.2, 1)",
  });
}
