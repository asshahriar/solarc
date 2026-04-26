export default function SectionEyebrow({ label, dark = false, className = "" }) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] ${
        dark ? "text-solar-muted-foreground" : "text-solar-secondary"
      } ${className}`}
    >
      <span className="h-2.5 w-2.5 rounded-[2px] bg-solar-accent" />
      {label}
    </p>
  );
}
