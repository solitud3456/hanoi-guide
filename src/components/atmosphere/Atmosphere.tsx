import { NoiseOverlay } from "./NoiseOverlay";
import { VignetteOverlay } from "./VignetteOverlay";

/**
 * Atmosphere
 *
 * The cinematic frame that sits over the whole app: a warm ambient glow, a soft
 * vignette, and film noise. Rain has been removed from the site entirely (no
 * page rain, no per-image rain, no hero rain). Pure CSS, pointer-events: none,
 * so it never blocks interaction. Each layer is individually toggleable.
 *
 * Layering: ambient + vignette sit behind page content (z-0); noise floats just
 * above it (z-40) so the whole frame shares one film texture.
 */

type AtmosphereProps = {
  ambient?: boolean;
  noise?: boolean;
  vignette?: boolean;
};

export function Atmosphere({
  ambient = true,
  noise = true,
  vignette = true,
}: AtmosphereProps) {
  return (
    <>
      {/* Behind content */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {ambient && <div className="hg-ambient absolute inset-0" />}
        {vignette && <VignetteOverlay />}
      </div>

      {/* Above content: shared film noise */}
      {noise && <NoiseOverlay className="fixed inset-0 z-40" opacity={0.05} />}
    </>
  );
}
