import Link from "next/link";

import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** Little Christmas tree with a star and baubles. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 40" aria-hidden className={cn("h-8 w-auto", className)}>
      <path d="M16 1.5l1.6 3.3 3.6.5-2.6 2.5.6 3.6L16 9.7l-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="#f5b82e" />
      <path d="M16 9 7 20h4.5L5 29h6l-6 7.5h22L21 29h6l-6.5-9H25z" fill="#1f8a4c" />
      <path d="M16 9l-4.5 7.5H16z M16 20h-6l-2 4h8z" fill="#2fa860" opacity=".6" />
      <rect x="13.5" y="36" width="5" height="3.5" rx="1" fill="#8b5a2b" />
      <circle cx="12" cy="18.5" r="1.4" fill="#e23b3b" />
      <circle cx="19.5" cy="25" r="1.5" fill="#f5b82e" />
      <circle cx="11" cy="31" r="1.5" fill="#e23b3b" />
      <circle cx="21" cy="33" r="1.4" fill="#e23b3b" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href={ROUTES.home}
      className={cn("flex items-center gap-1.5 text-lg font-bold tracking-tight", className)}
    >
      <LogoMark />
      <span>
        Secret<span className="text-festive-green">Santa</span>
      </span>
    </Link>
  );
}
