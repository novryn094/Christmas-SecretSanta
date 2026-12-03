import { cn } from "@/lib/utils";

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = parts.length > 1 ? parts[0][0] + parts.at(-1)![0] : (parts[0] ?? "?").slice(0, 2);
  return letters.toUpperCase();
}

/** A player's photo, or their initials when they haven't added one. */
export function PlayerAvatar({ name, url, className }: { name: string; url: string | null; className?: string }) {
  if (url) {
    // Photos can come from any sign-in provider's host, so skip next/image's allow-list.
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url} alt="" referrerPolicy="no-referrer" className={cn("size-8 shrink-0 rounded-full object-cover", className)} />;
  }
  return (
    <span aria-hidden className={cn("grid size-8 shrink-0 place-items-center rounded-full bg-festive-red text-xs font-bold text-white", className)}>
      {initials(name)}
    </span>
  );
}
