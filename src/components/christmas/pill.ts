import { cn } from "@/lib/utils";

type Size = "sm" | "md" | "lg";

const sizes: Record<Size, string> = {
  sm: "h-8 px-3.5 text-xs",
  md: "h-9 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

const base =
  "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full font-semibold transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-60";

/** The green rounded button used throughout the design. */
export function greenPill(size: Size = "md", className?: string) {
  return cn(
    base,
    sizes[size],
    "bg-festive-green text-white shadow-[0_4px_14px_-4px] shadow-festive-green/60 hover:-translate-y-px hover:brightness-110",
    className,
  );
}

export function ghostPill(size: Size = "md", className?: string) {
  return cn(base, sizes[size], "text-foreground hover:bg-white/60 dark:hover:bg-white/10", className);
}
