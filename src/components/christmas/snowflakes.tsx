import { SnowflakeIcon } from "lucide-react";

import { cn } from "@/lib/utils";

// Fixed positions so the server and browser render the same thing.
const FLAKES = [
  { top: "12%", left: "3%", size: "size-6", opacity: "opacity-60" },
  { top: "38%", left: "6%", size: "size-4", opacity: "opacity-40" },
  { top: "64%", left: "42%", size: "size-5", opacity: "opacity-50" },
  { top: "22%", left: "48%", size: "size-3", opacity: "opacity-50" },
  { top: "8%", left: "70%", size: "size-4", opacity: "opacity-40" },
  { top: "55%", left: "93%", size: "size-6", opacity: "opacity-50" },
  { top: "80%", left: "18%", size: "size-4", opacity: "opacity-40" },
];

/** Faint decorative snowflakes scattered behind a section. */
export function Snowflakes({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0", className)}>
      {FLAKES.map((flake, index) => (
        <SnowflakeIcon
          key={index}
          className={cn("absolute text-white drop-shadow-sm", flake.size, flake.opacity)}
          style={{ top: flake.top, left: flake.left }}
        />
      ))}
    </div>
  );
}
