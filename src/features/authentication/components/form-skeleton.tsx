/** Placeholder while the form reads the page's query string. */
export function FormSkeleton({ fields = 2 }: { fields?: number }) {
  return (
    <div aria-hidden className="flex flex-col gap-4">
      {Array.from({ length: fields }, (_, index) => (
        <div key={index} className="h-13 animate-pulse rounded-full bg-muted" />
      ))}
      <div className="h-14 animate-pulse rounded-full bg-festive-green/30" />
    </div>
  );
}
