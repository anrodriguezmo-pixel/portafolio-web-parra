/**
 * Graphic modules derived from the isotype (brandbook p.50): the "módulo
 * estructural" (the connecting blob) and "módulo interno" (the dome/eyelid).
 * Used functionally across the site — never as pure decoration.
 */

export function DomeMarker({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 24" className={className} aria-hidden="true">
      <path d="M2 22a18 18 0 0 1 36 0z" fill="currentColor" />
    </svg>
  );
}

export function BlobDivider({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 100" className={className} aria-hidden="true">
      <circle cx="30" cy="26" r="24" fill="currentColor" />
      <circle cx="30" cy="74" r="24" fill="currentColor" />
      <rect x="12" y="26" width="36" height="48" rx="18" fill="currentColor" />
    </svg>
  );
}

/** Clip-path style used to crop closing photographs in each case study. */
export const domeClipPath = "path('M0,320 C0,180 120,20 320,20 C520,20 640,180 640,320 Z')";
