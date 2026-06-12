import { cn } from "@/lib/cn";
import Reveal from "./Reveal";

export default function SectionHeader({
  eyebrow,
  title,
  desc,
  align = "left",
  tone = "light",
  className,
}) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <Reveal>
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-pill px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em]",
              dark
                ? "border border-white/15 bg-white/5 text-eco-300"
                : "border border-line bg-surface text-brand-600"
            )}
          >
            {eyebrow}
          </span>
        </Reveal>
      )}
      {title && (
        <Reveal delay={0.05}>
          <h2
            className={cn(
              "mt-4 text-3xl font-bold sm:text-4xl",
              dark ? "text-white" : "text-ink"
            )}
          >
            {title}
          </h2>
        </Reveal>
      )}
      {desc && (
        <Reveal delay={0.1}>
          <p className={cn("mt-4 text-base leading-relaxed", dark ? "text-white/70" : "text-muted")}>
            {desc}
          </p>
        </Reveal>
      )}
    </div>
  );
}
