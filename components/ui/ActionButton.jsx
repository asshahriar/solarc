export default function ActionButton({
  children,
  href = "#",
  variant = "primary",
  className = "",
}) {
  const styles = {
    primary:
      "bg-solar-accent text-solar-base hover:bg-solar-accent-strong focus-visible:outline-solar-accent",
    secondary:
      "bg-solar-white text-solar-base border border-solar-border hover:bg-solar-strong focus-visible:outline-solar-accent",
    dark:
      "bg-solar-base text-solar-white border border-solar-border-dark hover:bg-solar-strong-dark focus-visible:outline-solar-accent",
  };

  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 rounded-[6px] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors ${styles[variant]} ${className}`}
    >
      <span>{children}</span>
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-[2px] bg-solar-white/90 text-[10px] leading-none text-solar-base">
        ↗
      </span>
    </a>
  );
}
