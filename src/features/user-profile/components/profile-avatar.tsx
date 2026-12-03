import { cn } from "@/lib/utils";

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = parts.length > 1 ? parts[0][0] + parts.at(-1)![0] : (parts[0] ?? "?").slice(0, 2);
  return letters.toUpperCase();
}

/** Round photo with a green ring, or the person's initials when there's no photo. */
export function ProfileAvatar({ name, url, className }: { name: string; url: string | null; className?: string }) {
  const ring = "shrink-0 rounded-full border-4 border-white shadow-lg ring-3 ring-festive-green";
  if (!url) {
    return (
      <span aria-hidden className={cn(ring, "grid place-items-center bg-festive-red font-heading text-4xl font-bold text-white", className)}>
        {initials(name)}
      </span>
    );
  }
  return (
    // Photos come from Supabase Storage or an OAuth provider, so skip next/image's domain allow-list.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={url} alt="" referrerPolicy="no-referrer" className={cn(ring, "bg-white object-cover", className)} />
  );
}
