import Link from "next/link";
import { cn } from "@/lib/cn";
import { COMPANY } from "@/config/site";

/**
 * Brand lockup. Placeholder mark until the real logo export lands —
 * drop `public/logo.svg` and swap the <span> mark for an <Image>.
 */
export default function Logo({ tone = "light", className }) {
  const dark = tone === "dark";
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)}>
      <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl bg-brand-600 shadow-lift">
        <span className="absolute inset-0 bg-gradient-to-br from-brand-600 to-brand-900" />
        {/* recycling-style mark */}
        <svg viewBox="0 0 24 24" className="relative h-6 w-6" fill="none" stroke="#32cc32" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 19H4.8a2 2 0 0 1-1.7-3l1.1-1.9" />
          <path d="m6.3 9-1.9 3.3 3.3 1.9" />
          <path d="M12.5 4.5 14 7l2.6-1.5" />
          <path d="M14 7l-2 3.5" />
          <path d="M19.2 14.9 21 18a2 2 0 0 1-1.7 3H16" />
          <path d="m17.7 21-1.9-3.3-3.3 1.9" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("text-[15px] font-bold tracking-tight", dark ? "text-white" : "text-ink")}>
          Fabirflex
        </span>
        <span className={cn("text-[10px] font-semibold uppercase tracking-[0.18em]", dark ? "text-eco-300" : "text-eco-600")}>
          Industries
        </span>
      </span>
    </Link>
  );
}
