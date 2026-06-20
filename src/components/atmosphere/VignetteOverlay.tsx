/**
 * VignetteOverlay
 *
 * Darkens the frame toward the void at its edges, weighted to the bottom.
 * Pure gradient, no motion.
 */

type VignetteOverlayProps = {
  /** 0 to 1. */
  opacity?: number;
  className?: string;
};

export function VignetteOverlay({ opacity = 1, className = "" }: VignetteOverlayProps) {
  return (
    <div
      aria-hidden
      className={`hg-vignette pointer-events-none absolute inset-0 ${className}`}
      style={{ opacity }}
    />
  );
}
