import { StarIcon } from "lucide-react";

const compact = new Intl.NumberFormat("en-GB", { notation: "compact", maximumFractionDigits: 1 });

function Stars({ className }: { className: string }) {
  return (
    <span className={className}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} className="size-3.5 shrink-0 fill-current" />
      ))}
    </span>
  );
}

export function StarRating({ rating, reviewCount }: { rating: number | null; reviewCount: number }) {
  if (rating === null) return <p className="text-xs text-foreground/60">No reviews yet</p>;

  const reviews = `${compact.format(reviewCount).toLowerCase()} review${reviewCount === 1 ? "" : "s"}`;

  return (
    <p className="flex flex-wrap items-center gap-x-1.5 text-xs text-foreground/70">
      <span className="relative inline-flex" role="img" aria-label={`Rated ${rating} out of 5 from ${reviews}`}>
        <Stars className="flex text-black/15 dark:text-white/20" />
        <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${(rating / 5) * 100}%` }}>
          <Stars className="flex text-festive-gold" />
        </span>
      </span>
      <span aria-hidden>
        {rating.toFixed(1)} ({reviews})
      </span>
    </p>
  );
}
