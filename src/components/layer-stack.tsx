/** Alur sistem digambar sebagai lapisan 3D isometrik. Urutan DOM = urutan alur. */
export function LayerStack({ steps, label }: { steps: string[]; label: string }) {
  return (
    <div className="iso-scene flex flex-col items-center justify-between gap-4 px-5 py-6">
      <div className="iso-stage">
        <ol className="iso" aria-label={label}>
          {steps.map((step, i) => (
            <li
              key={step}
              className="iso-slab"
              style={{ "--i": steps.length - 1 - i } as React.CSSProperties}
            >
              <span className="flex items-center gap-2 px-3">
                <span className="text-[0.7rem] text-primary/80 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <p className="relative z-10 text-center font-mono text-xs text-muted-foreground">
        {steps.join(" → ")}
      </p>
    </div>
  );
}
