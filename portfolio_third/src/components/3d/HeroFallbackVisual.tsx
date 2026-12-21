const ORBIT_LABELS = [
  { label: 'Python', position: 'top-3 left-1/2 -translate-x-1/2' },
  { label: 'React', position: 'top-[22%] right-2 sm:right-4' },
  { label: 'AI/ML', position: 'bottom-[22%] right-2 sm:right-4' },
  { label: 'APIs', position: 'bottom-3 left-1/2 -translate-x-1/2' },
  { label: 'Databases', position: 'bottom-[22%] left-2 sm:left-4' },
  { label: 'Generative AI', position: 'top-[22%] left-2 sm:left-4' },
];

export function HeroFallbackVisual() {
  return (
    <div
      className="relative mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center sm:max-w-[400px]"
      role="img"
      aria-label="PMS interactive engineering universe orbital diagram featuring Python, React, AI/ML, APIs, Databases, and Generative AI"
    >
      {/* Outer orbital ring */}
      <div className="absolute inset-4 rounded-full border border-[var(--border-strong)] opacity-60" />
      {/* Middle tilted ring */}
      <div className="absolute inset-12 rounded-full border border-dashed border-[var(--accent-teal)]/45" />
      {/* Inner calibration ring */}
      <div className="absolute inset-20 rounded-full border border-[var(--border-subtle)]" />

      {/* Central PMS monogram medallion */}
      <div className="relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full border border-[var(--accent-cyan)]/45 bg-[var(--bg-card)] shadow-card">
        <span className="font-sans text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          PMS
        </span>
        <span className="mt-0.5 font-mono text-[10px] font-medium uppercase tracking-widest text-[var(--accent-teal)]">
          PY · AI · WEB
        </span>
      </div>

      {/* Six engineering domain nodes */}
      {ORBIT_LABELS.map((item) => (
        <span
          key={item.label}
          className={`absolute ${item.position} rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)] shadow-sm`}
        >
          {item.label}
        </span>
      ))}
    </div>
  );
}
