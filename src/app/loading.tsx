export default function Loading() {
  return (
    <div
      className="min-h-[70vh] flex items-center justify-center pt-20 px-5"
      role="status"
      aria-label="Loading page"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="h-3 w-3 bg-accent animate-pulse" aria-hidden="true" />
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-tertiary">
          Loading view...
        </p>
      </div>
    </div>
  );
}
