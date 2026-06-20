/**
 * NoiseOverlay
 *
 * Monochrome fractal-noise film grain, soft-light blended over the frame
 * (the noise/grain texture, driven by the .hg-grain utility in globals.css).
 * Static (no animation), so it is reduced-motion safe by nature.
 */

type NoiseOverlayProps = {
  /** 0 to 1. Around 0.05 reads as texture, not snow. */
  opacity?: number;
  className?: string;
};

export function NoiseOverlay({ opacity = 0.05, className = "" }: NoiseOverlayProps) {
  return (
    <div
      aria-hidden
      className={`hg-grain pointer-events-none absolute inset-0 ${className}`}
      style={{ opacity }}
    />
  );
}
