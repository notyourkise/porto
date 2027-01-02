"use client";

import { CheckIcon } from "@phosphor-icons/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { Dictionary, ExperienceItem, ExperiencePhoto } from "@/content/profile";
import { cn } from "@/lib/utils";

type Props = {
  items: ExperienceItem[];
  labels: Pick<Dictionary["experience"], "tracks" | "stationPrefix" | "photoLabel">;
};

type Point = { x: number; y: number };

type TrackGeometry = {
  width: number;
  height: number;
  pathD: string;
  startY: number;
  stationPts: Point[];
  isDesktop: boolean;
};

const CAR_OFFSETS = [0, 41, 80, 120] as const;

function buildSerpentinePath(
  stationPts: Point[],
  centerX: number,
  height: number,
): { pathD: string; startY: number } {
  if (stationPts.length === 0) return { pathD: "", startY: 0 };

  const first = stationPts[0];
  const last = stationPts[stationPts.length - 1];
  const startY = Math.max(8, first.y - 118);
  const endY = Math.min(height - 8, last.y + 78);

  const pts: Point[] = [{ x: centerX, y: startY }, ...stationPts, { x: centerX, y: endY }];
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;

  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const midY = (a.y + b.y) / 2;
    d += ` C ${a.x.toFixed(1)} ${midY.toFixed(1)}, ${b.x.toFixed(1)} ${midY.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }

  return { pathD: d, startY };
}

function findArcLengthForPoint(pathEl: SVGPathElement, target: Point, totalLen: number): number {
  const samples = Math.max(140, Math.ceil(totalLen / 12));
  let bestLen = 0;
  let bestDistSq = Number.POSITIVE_INFINITY;

  for (let i = 0; i <= samples; i++) {
    const len = (i / samples) * totalLen;
    const p = pathEl.getPointAtLength(len);
    const dx = p.x - target.x;
    const dy = p.y - target.y;
    const dSq = dx * dx + dy * dy;
    if (dSq < bestDistSq) {
      bestDistSq = dSq;
      bestLen = len;
    }
  }

  let lo = Math.max(0, bestLen - totalLen / samples);
  let hi = Math.min(totalLen, bestLen + totalLen / samples);
  for (let iter = 0; iter < 10; iter++) {
    const m1 = lo + (hi - lo) / 3;
    const m2 = hi - (hi - lo) / 3;
    const p1 = pathEl.getPointAtLength(m1);
    const p2 = pathEl.getPointAtLength(m2);
    const d1 = (p1.x - target.x) ** 2 + (p1.y - target.y) ** 2;
    const d2 = (p2.x - target.x) ** 2 + (p2.y - target.y) ** 2;
    if (d1 < d2) hi = m2;
    else lo = m1;
  }

  return (lo + hi) / 2;
}

/**
 * Galeri foto editorial per stasiun:
 * 1 foto → bingkai tunggal rapi + keterangan;
 * 2–4 foto → foto utama + deretan thumbnail rata penuh yang bisa diklik.
 */
function StationPhotoGallery({
  photos,
  photoLabel,
  className,
}: {
  photos: ExperiencePhoto[];
  photoLabel: string;
  className?: string;
}) {
  const [selected, setSelected] = useState(0);
  const current = photos[selected] ?? photos[0];
  const hasMultiple = photos.length > 1;
  const hasWideLead = Boolean(photos[0]?.wide);

  const frameAspectClass = !hasMultiple
    ? hasWideLead
      ? "aspect-[16/10]"
      : "aspect-[4/5]"
    : hasWideLead
      ? "aspect-[4/3]"
      : "aspect-square";

  const gridColsClass =
    photos.length === 2
      ? "grid-cols-2"
      : photos.length === 3
        ? "grid-cols-3"
        : "grid-cols-4";

  return (
    <div className={cn("w-full max-w-[22rem]", className)}>
      <figure className="overflow-hidden border bg-muted/35">
        <div className={cn("relative w-full overflow-hidden bg-muted/45", frameAspectClass)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={current.alt}
            loading="lazy"
            decoding="async"
            width={720}
            height={960}
            style={{ objectPosition: current.position ?? "50% 42%" }}
            className="size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
        </div>

        {(current.caption || hasMultiple) && (
          <figcaption className="flex items-center justify-between gap-3 border-t bg-card/90 px-3 py-2 text-xs text-muted-foreground">
            <span className="truncate">{current.caption ?? current.alt}</span>
            {hasMultiple && (
              <span className="shrink-0 font-mono text-[0.7rem] text-primary tabular-nums">
                {selected + 1}/{photos.length}
              </span>
            )}
          </figcaption>
        )}
      </figure>

      {hasMultiple && (
        <div
          role="group"
          aria-label={photoLabel}
          className={cn("mt-2 grid gap-2", gridColsClass)}
        >
          {photos.map((photo, idx) => {
            const active = idx === selected;
            return (
              <button
                key={photo.src}
                type="button"
                aria-pressed={active}
                aria-label={photo.caption ?? photo.alt}
                onClick={() => setSelected(idx)}
                className={cn(
                  "group relative aspect-square min-h-11 w-full cursor-pointer overflow-hidden border bg-muted/40 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  active
                    ? "border-primary ring-2 ring-primary/35 opacity-100"
                    : "border-border opacity-65 hover:opacity-100",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={240}
                  height={240}
                  style={{ objectPosition: photo.position ?? "50% 42%" }}
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/**
 * Lokomotif uap klasik terartikulasi (Lokomotif + Tender Batu Bara + 2 Gerbong Klasik)
 * dengan ketel baja, aksen kuningan, kepulan uap animasi, dan lampu tungsten hangat.
 */
function ClassicSteamCarSvg({ carIndex, uid }: { carIndex: number; uid: string }) {
  if (carIndex === 0) {
    return (
      <g filter={`url(#${uid}-shadow)`}>
        <polygon points="21,-4 96,-21 96,21 21,4" fill={`url(#${uid}-beam-warm)`} />
        <path d="M18,-7.5 L26,-3 L26,3 L18,7.5 Z" fill="#334155" stroke="#0f172a" strokeWidth="0.9" />
        <line x1="20" y1="-5" x2="25" y2="-2" stroke="#94a3b8" strokeWidth="0.8" />
        <line x1="20" y1="5" x2="25" y2="2" stroke="#94a3b8" strokeWidth="0.8" />
        <rect x="-23" y="-2.5" width="6" height="5" fill="#475569" />

        <rect
          x="-20"
          y="-10"
          width="14"
          height="20"
          rx="1.8"
          fill="#7f1d1d"
          stroke="#1e293b"
          strokeWidth="1"
        />
        <rect x="-18" y="-7.5" width="9" height="15" rx="1.2" fill="#991b1b" />
        <circle cx="-11" cy="0" r="2.2" fill="#fbbf24" fillOpacity="0.85" />

        <rect
          x="-8"
          y="-7.6"
          width="27"
          height="15.2"
          rx="5"
          fill={`url(#${uid}-steam-boiler)`}
          stroke="#0f172a"
          strokeWidth="0.9"
        />
        <line x1="-2" y1="-7.4" x2="-2" y2="7.4" stroke={`url(#${uid}-brass)`} strokeWidth="1.6" />
        <line x1="7" y1="-7.4" x2="7" y2="7.4" stroke={`url(#${uid}-brass)`} strokeWidth="1.6" />
        <line x1="14" y1="-7.1" x2="14" y2="7.1" stroke={`url(#${uid}-brass)`} strokeWidth="1.4" />

        <circle cx="2.5" cy="0" r="4" fill={`url(#${uid}-brass)`} stroke="#78350f" strokeWidth="0.8" />
        <circle cx="2.5" cy="0" r="1.4" fill="#fef3c7" fillOpacity="0.7" />

        <circle cx="13.5" cy="0" r="3" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
        <g className="steam-puff-group">
          <circle cx="12" cy="0" r="3.6" className="steam-puff steam-puff-1" />
          <circle cx="7" cy="-1.5" r="4.8" className="steam-puff steam-puff-2" />
          <circle cx="1" cy="1.8" r="6" className="steam-puff steam-puff-3" />
        </g>

        <circle cx="20.5" cy="0" r="2.4" fill="#fef08a" stroke="#b45309" strokeWidth="0.9" />
      </g>
    );
  }

  if (carIndex === 1) {
    return (
      <g filter={`url(#${uid}-shadow)`}>
        <rect x="-21" y="-2.5" width="6" height="5" fill="#475569" />
        <rect
          x="-16"
          y="-9"
          width="32"
          height="18"
          rx="2"
          fill="#1e293b"
          stroke="#0f172a"
          strokeWidth="1"
        />
        <rect
          x="-13"
          y="-6.8"
          width="26"
          height="13.6"
          rx="1.4"
          fill="#0f172a"
          stroke={`url(#${uid}-brass)`}
          strokeWidth="0.9"
        />
        <circle cx="-6" cy="-2" r="3.2" fill="#334155" />
        <circle cx="1" cy="1.5" r="3.8" fill="#1e293b" />
        <circle cx="7" cy="-1.5" r="3.4" fill="#334155" />
        <circle cx="-1" cy="-3" r="2.6" fill="#475569" fillOpacity="0.65" />
        <circle cx="5" cy="2.5" r="2.5" fill="#475569" fillOpacity="0.6" />
      </g>
    );
  }

  return (
    <g filter={`url(#${uid}-shadow)`}>
      {carIndex === 2 && <rect x="-22" y="-2.5" width="6" height="5" fill="#475569" />}
      <rect x="-16" y="-12.5" width="32" height="25" rx="4" fill={`url(#${uid}-warm-glow)`} />
      <rect
        x="-19"
        y="-9.5"
        width="38"
        height="19"
        rx="2.4"
        fill="#1e293b"
        stroke="#0f172a"
        strokeWidth="1"
      />
      <rect
        x="-17.2"
        y="-7.6"
        width="34.4"
        height="15.2"
        rx="1.4"
        fill="none"
        stroke={`url(#${uid}-brass)`}
        strokeWidth="1"
      />
      <rect x="-14" y="-4.5" width="28" height="9" rx="2" fill="#334155" stroke="#64748b" strokeWidth="0.7" />
      {[-9, 0, 9].map((vx) => (
        <circle key={vx} cx={vx} cy="0" r="1.7" fill={`url(#${uid}-brass)`} />
      ))}
      {carIndex === 3 && (
        <>
          <circle cx="-19" cy="-5.2" r="1.6" fill="#ef4444" />
          <circle cx="-19" cy="5.2" r="1.6" fill="#ef4444" />
        </>
      )}
    </g>
  );
}

export function ExperienceShowcase({ items, labels }: Props) {
  const uid = useId().replace(/:/g, "");
  const stageRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const energizedRef = useRef<SVGPathElement>(null);
  const anchorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const carRefs = useRef<(SVGGElement | null)[]>([]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [geometry, setGeometry] = useState<TrackGeometry>({
    width: 0,
    height: 0,
    pathD: "",
    startY: 0,
    stationPts: [],
    isDesktop: true,
  });

  const stationLensRef = useRef<number[]>([]);
  const totalLenRef = useRef(0);
  const currentLenRef = useRef(0);
  const targetLenRef = useRef(0);
  const activeIdxRef = useRef(0);
  const isDesktopRef = useRef(true);
  const stationPtsRef = useRef<Point[]>([]);

  // Ukur posisi aktual seluruh stasiun & susun jalur S-curve halus
  const measureTrack = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const stageRect = stage.getBoundingClientRect();
    if (stageRect.width === 0 || stageRect.height === 0) return;

    const isDesktop = stageRect.width >= 1024;
    isDesktopRef.current = isDesktop;

    const pts: Point[] = [];
    for (let i = 0; i < items.length; i++) {
      const anchor = anchorRefs.current[i];
      if (!anchor) return;
      const r = anchor.getBoundingClientRect();
      pts.push({
        x: r.left - stageRect.left + r.width / 2,
        y: r.top - stageRect.top + r.height / 2,
      });
    }

    const centerX = isDesktop ? stageRect.width / 2 : 32;
    const { pathD, startY } = buildSerpentinePath(pts, centerX, stageRect.height);

    stationPtsRef.current = pts;
    setGeometry({
      width: stageRect.width,
      height: stageRect.height,
      pathD,
      startY,
      stationPts: pts,
      isDesktop,
    });
  }, [items.length]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const rafId = window.requestAnimationFrame(measureTrack);
    const ro = new ResizeObserver(() => measureTrack());
    ro.observe(stage);
    window.addEventListener("resize", measureTrack, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", measureTrack);
    };
  }, [measureTrack]);

  // Tempatkan lokomotif & 3 gerbong terartikulasi mengikuti kurva rel
  const renderTrainAt = useCallback((headLen: number) => {
    const pathEl = pathRef.current;
    const totalLen = totalLenRef.current;
    if (!pathEl || totalLen <= 0) return;

    const scale = isDesktopRef.current ? 1 : 0.7;

    const energized = energizedRef.current;
    if (energized) {
      energized.style.strokeDasharray = `${totalLen}`;
      energized.style.strokeDashoffset = `${Math.max(0, totalLen - headLen)}`;
    }

    for (let i = 0; i < CAR_OFFSETS.length; i++) {
      const carG = carRefs.current[i];
      if (!carG) continue;

      const carLen = headLen - CAR_OFFSETS[i] * scale;
      if (carLen < 2 || carLen > totalLen - 2) {
        carG.setAttribute("opacity", "0");
        continue;
      }

      const p = pathEl.getPointAtLength(carLen);
      const pAhead = pathEl.getPointAtLength(Math.min(totalLen, carLen + 4));
      const pBehind = pathEl.getPointAtLength(Math.max(0, carLen - 4));
      const angle = (Math.atan2(pAhead.y - pBehind.y, pAhead.x - pBehind.x) * 180) / Math.PI;

      carG.setAttribute("opacity", "1");
      carG.setAttribute(
        "transform",
        `translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)}) rotate(${angle.toFixed(1)}) scale(${scale})`,
      );
    }

    const lens = stationLensRef.current;
    if (lens.length > 0) {
      let nearest = 0;
      let minDiff = Number.POSITIVE_INFINITY;
      for (let i = 0; i < lens.length; i++) {
        const diff = Math.abs(headLen - lens[i]);
        if (diff < minDiff) {
          minDiff = diff;
          nearest = i;
        }
      }
      if (nearest !== activeIdxRef.current) {
        activeIdxRef.current = nearest;
        setActiveIdx(nearest);
      }
    }
  }, []);

  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl || !geometry.pathD || geometry.stationPts.length === 0) return;

    const totalLen = pathEl.getTotalLength();
    totalLenRef.current = totalLen;
    stationLensRef.current = geometry.stationPts.map((pt) =>
      findArcLengthForPoint(pathEl, pt, totalLen),
    );

    const startLen = stationLensRef.current[activeIdxRef.current] ?? 0;
    currentLenRef.current = startLen;
    targetLenRef.current = startLen;
    renderTrainAt(startLen);
  }, [geometry, renderTrainAt]);

  const computeScrollTargetLen = useCallback((): number | null => {
    const stage = stageRef.current;
    const pts = stationPtsRef.current;
    const lens = stationLensRef.current;
    if (!stage || pts.length === 0 || lens.length === 0) return null;

    const stageTop = stage.getBoundingClientRect().top;
    const readLineY = window.innerHeight * 0.44 - stageTop;

    if (readLineY <= pts[0].y) return lens[0];
    if (readLineY >= pts[pts.length - 1].y) return lens[lens.length - 1];

    for (let i = 0; i < pts.length - 1; i++) {
      const yA = pts[i].y;
      const yB = pts[i + 1].y;
      if (readLineY >= yA && readLineY <= yB) {
        const t = (readLineY - yA) / Math.max(1, yB - yA);
        return lens[i] + t * (lens[i + 1] - lens[i]);
      }
    }
    return lens[0];
  }, []);

  // Animasi scroll-follow halus 60fps
  useEffect(() => {
    if (!geometry.pathD) return;
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const diff = targetLenRef.current - currentLenRef.current;
      if (Math.abs(diff) > 0.35) {
        currentLenRef.current = reduceMotion
          ? targetLenRef.current
          : currentLenRef.current + diff * Math.min(1, dt * 8.5);
        renderTrainAt(currentLenRef.current);
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      if (Math.abs(diff) > 0.01) {
        currentLenRef.current = targetLenRef.current;
        renderTrainAt(currentLenRef.current);
      }

      rafId = 0;
    };

    const onScroll = () => {
      const target = computeScrollTargetLen();
      if (target !== null) {
        targetLenRef.current = target;
        if (!rafId) {
          lastTs = performance.now();
          rafId = window.requestAnimationFrame(tick);
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [geometry.pathD, computeScrollTargetLen, renderTrainAt]);

  const handleStationClick = (idx: number) => {
    const row = rowRefs.current[idx];
    if (row) {
      row.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div ref={stageRef} className="relative mt-6 pt-24 pb-14">
      {/* Layer 1 (z-0): Rel Baja Kembar, Bantalan, & Portal Depot */}
      {geometry.width > 0 && geometry.pathD && (
        <svg
          width={geometry.width}
          height={geometry.height}
          viewBox={`0 0 ${geometry.width} ${geometry.height}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-visible"
        >
          <path
            d={geometry.pathD}
            fill="none"
            stroke="var(--muted)"
            strokeWidth={geometry.isDesktop ? 38 : 26}
            strokeLinecap="round"
            opacity="0.72"
          />
          <path
            d={geometry.pathD}
            fill="none"
            stroke="var(--rail-sleeper)"
            strokeWidth={geometry.isDesktop ? 26 : 18}
            strokeDasharray="3.5 9.5"
          />
          <path
            ref={pathRef}
            d={geometry.pathD}
            fill="none"
            stroke="var(--rail-steel)"
            strokeWidth={geometry.isDesktop ? 16 : 11.5}
            strokeLinecap="round"
          />
          <path
            ref={energizedRef}
            d={geometry.pathD}
            fill="none"
            stroke="var(--primary)"
            strokeWidth={geometry.isDesktop ? 16 : 11.5}
            strokeLinecap="round"
          />
          <path
            d={geometry.pathD}
            fill="none"
            stroke="var(--background)"
            strokeWidth={geometry.isDesktop ? 11.2 : 7.8}
            strokeLinecap="round"
          />
          <path
            d={geometry.pathD}
            fill="none"
            stroke="var(--muted)"
            strokeWidth={geometry.isDesktop ? 11.2 : 7.8}
            strokeLinecap="round"
            opacity="0.55"
          />
          <path
            d={geometry.pathD}
            fill="none"
            stroke="var(--rail-sleeper)"
            strokeWidth={geometry.isDesktop ? 11.2 : 7.8}
            strokeDasharray="3.5 9.5"
          />

          <g transform={`translate(${geometry.isDesktop ? geometry.width / 2 : 32}, ${geometry.startY})`}>
            <rect
              x={geometry.isDesktop ? -26 : -18}
              y="-10"
              width={geometry.isDesktop ? 52 : 36}
              height="13"
              rx="3"
              fill="var(--card)"
              stroke="var(--border)"
              strokeWidth="1.4"
            />
            <line
              x1={geometry.isDesktop ? -16 : -10}
              y1="-3.5"
              x2={geometry.isDesktop ? 16 : 10}
              y2="-3.5"
              stroke="var(--primary)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </svg>
      )}

      {/* Layer 2 (z-20, pointer-events-none): Lokomotif Uap 4 Gerbong Terartikulasi */}
      {geometry.width > 0 && geometry.pathD && (
        <svg
          width={geometry.width}
          height={geometry.height}
          viewBox={`0 0 ${geometry.width} ${geometry.height}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-visible"
        >
          <defs>
            <filter id={`${uid}-shadow`} x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.8" floodColor="#020617" floodOpacity="0.42" />
            </filter>

            <clipPath id={`${uid}-portal-clip`}>
              <rect
                x="-80"
                y={geometry.startY}
                width={geometry.width + 160}
                height={geometry.height - geometry.startY + 100}
              />
            </clipPath>

            <linearGradient id={`${uid}-steam-boiler`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="30%" stopColor="#1e293b" />
              <stop offset="65%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>

            <linearGradient id={`${uid}-brass`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="50%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>

            <linearGradient id={`${uid}-beam-warm`} x1="0" y1="0.5" x2="1" y2="0.5">
              <stop offset="0%" stopColor="#fde047" stopOpacity="0.62" />
              <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </linearGradient>

            <radialGradient id={`${uid}-warm-glow`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g clipPath={`url(#${uid}-portal-clip)`}>
            {[3, 2, 1, 0].map((carIdx) => (
              <g
                key={carIdx}
                ref={(el) => {
                  carRefs.current[carIdx] = el;
                }}
                opacity="0"
              >
                <ClassicSteamCarSvg carIndex={carIdx} uid={uid} />
              </g>
            ))}
          </g>
        </svg>
      )}

      {/* 9 Stasiun Pengalaman Berselang-seling di Kiri & Kanan Lengkungan Rel */}
      <ol className="relative z-10 space-y-14 lg:space-y-16">
        {items.map((item, idx) => {
          const isLeftContent = idx % 2 === 0;
          const isActive = idx === activeIdx;
          const stationCode = `${labels.stationPrefix}-${String(idx + 1).padStart(2, "0")}`;
          const hasPhotos = Boolean(item.photos && item.photos.length > 0);

          const contentBlock = (
            <div
              className={cn(
                "transition-opacity duration-300",
                isActive ? "opacity-100" : "opacity-85 hover:opacity-100",
              )}
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => handleStationClick(idx)}
                  className={cn(
                    "cursor-pointer border px-2.5 py-1 font-mono font-semibold tracking-wider tabular-nums transition-colors",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-primary/40 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground",
                  )}
                >
                  {stationCode}
                </button>
                <span className="border px-2.5 py-1 font-mono text-muted-foreground">
                  {labels.tracks[item.track]}
                </span>
                <span className="font-mono text-muted-foreground tabular-nums">{item.period}</span>
              </div>

              <h3 className="mt-3.5 text-xl font-semibold tracking-tight sm:text-2xl">
                {item.place}
              </h3>
              <p className="mt-1 text-sm font-medium text-primary sm:text-base">{item.role}</p>

              <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
                {item.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {item.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                  >
                    <CheckIcon
                      aria-hidden="true"
                      weight="bold"
                      className="mt-1 size-4 shrink-0 text-primary"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {hasPhotos && item.photos && (
                <div className="mt-5 lg:hidden">
                  <StationPhotoGallery
                    photos={item.photos}
                    photoLabel={labels.photoLabel}
                    className="max-w-none"
                  />
                </div>
              )}
            </div>
          );

          const oppositeVisual = (
            <div
              className={cn(
                "hidden lg:flex lg:items-center",
                isLeftContent ? "lg:justify-start lg:pl-4" : "lg:justify-end lg:pr-4",
              )}
            >
              {hasPhotos && item.photos ? (
                <StationPhotoGallery photos={item.photos} photoLabel={labels.photoLabel} />
              ) : (
                <div className={cn("select-none", !isLeftContent && "text-right")}>
                  <p
                    className={cn(
                      "font-mono text-5xl font-bold tracking-tighter tabular-nums transition-colors duration-300 xl:text-6xl",
                      isActive ? "text-primary/30" : "text-foreground/10",
                    )}
                  >
                    {item.year}
                  </p>
                  <p className="mt-1 font-mono text-xs tracking-wider text-muted-foreground uppercase">
                    {stationCode} · {item.shortPlace}
                  </p>
                </div>
              )}
            </div>
          );

          return (
            <li
              key={item.place}
              ref={(el) => {
                rowRefs.current[idx] = el;
              }}
              className="relative grid grid-cols-[4rem_1fr] items-center gap-4 py-4 lg:grid-cols-[1fr_14rem_1fr] lg:gap-6 lg:py-6 xl:grid-cols-[1fr_17rem_1fr]"
            >
              <div className="hidden lg:block">{isLeftContent ? contentBlock : oppositeVisual}</div>

              <div className="relative flex h-full min-h-20 items-center">
                <div
                  ref={(el) => {
                    anchorRefs.current[idx] = el;
                  }}
                  className={cn(
                    "relative transition-all",
                    isLeftContent ? "ml-[24%] lg:ml-[22%]" : "ml-[70%] lg:ml-[78%]",
                    "-translate-x-1/2",
                  )}
                >
                  <button
                    type="button"
                    aria-label={`${stationCode} ${item.place}`}
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => handleStationClick(idx)}
                    className={cn(
                      "group relative grid size-7 cursor-pointer place-items-center rounded-full border-2 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      isActive
                        ? "scale-115 border-primary bg-primary text-primary-foreground shadow-[0_0_0_6px_color-mix(in_oklab,var(--primary)_22%,transparent)]"
                        : "border-primary/70 bg-background text-primary hover:scale-110 hover:border-primary",
                    )}
                  >
                    <span className="font-mono text-[0.6rem] font-bold tabular-nums">
                      {idx + 1}
                    </span>
                  </button>
                </div>
              </div>

              <div>
                <div className="lg:hidden">{contentBlock}</div>
                <div className="hidden lg:block">{isLeftContent ? oppositeVisual : contentBlock}</div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
