import { cn } from "@/lib/utils";

/** A small Santa hat that sits on the first letter of a heading. */
export function SantaHat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" aria-hidden className={cn("h-auto", className)}>
      <path d="M8 36C10 18 22 6 38 6c9 0 15 6 18 14l-6 4c-2-5-6-8-11-8-9 0-15 8-17 20z" fill="#d62f2f" />
      <path d="M22 36c2-12 8-20 17-20 5 0 9 3 11 8" fill="none" stroke="#a81f24" strokeWidth="2" opacity=".5" />
      <rect x="3" y="33" width="40" height="11" rx="5.5" fill="#fff" stroke="#e7e2e8" />
      <circle cx="55" cy="24" r="7" fill="#fff" stroke="#e7e2e8" />
    </svg>
  );
}
