// Two overlapping squares using the active theme, with the background showing
// through their overlap. app/icon.svg has the same geometry with favicon padding.
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 3 3" className={className} aria-hidden="true">
      <rect width="2" height="2" fill="currentColor" />
      <rect x="1" y="1" width="2" height="2" fill="var(--primary)" />
      <rect x="1" y="1" width="1" height="1" fill="var(--background)" />
    </svg>
  );
}
