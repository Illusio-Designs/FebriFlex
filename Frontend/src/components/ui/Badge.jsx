import { cn } from "@/lib/cn";

const tones = {
  brand: "border-brand-200 bg-brand-50 text-brand-600",
  eco: "border-eco-300 bg-eco-100 text-eco-700",
  dark: "border-white/20 bg-white/10 text-white",
  outline: "border-line-strong bg-white text-ink-soft",
};

export default function Badge({ tone = "brand", className, children }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-xs font-semibold",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
