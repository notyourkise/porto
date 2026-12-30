/** Alur sistem digambar sebagai lapisan 3D. Urutan DOM = urutan alur. */
export function LayerStack({ steps, label }: { steps: string[]; label: string }) {
  return (
    <div className="iso-scene">
      <ol className="iso" aria-label={label}>
        {steps.map((step, i) => (
          <li key={step} className="iso-slab" style={{ "--i": steps.length - 1 - i } as React.CSSProperties}>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
