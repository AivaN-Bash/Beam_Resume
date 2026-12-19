import { useEffect, useState } from "react";

const TOTAL_DURATION_MS = 1280;

/**
 * Atlus-inspired (Metaphor × Persona) kinetic cut-in intro adapted to Phawat's palette.
 * Pure GPU-composited CSS choreography, non-blocking (pointer-events: none), and skipped
 * automatically when prefers-reduced-motion is enabled.
 */
export default function CutInLoader() {
  const [active, setActive] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (!active) return undefined;
    const timer = window.setTimeout(() => setActive(false), TOTAL_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [active]);

  if (!active) return null;

  return (
    <div className="cutin-overlay" aria-hidden="true">
      <div className="cutin-shutter cutin-shutter-top" />
      <div className="cutin-shutter cutin-shutter-bottom" />

      <div className="cutin-band-wrap">
        <div className="cutin-band">
          <div className="cutin-bg-grid" />
          <div className="cutin-slash-flash" />
          <div className="cutin-edge cutin-edge-top" />
          <div className="cutin-edge cutin-edge-bottom" />

          <div className="cutin-portrait-wrap">
            <img
              className="cutin-portrait"
              src={`${import.meta.env.BASE_URL}images/phawat-cutout.png`}
              alt=""
              width="480"
              height="600"
              decoding="async"
            />
          </div>

          <div className="cutin-inner">
            <div className="cutin-copy">
              <div className="cutin-tag">
                <span className="cutin-diamond" />
                <span className="cutin-prompt">❯</span>
                <span>INIT // PORTFOLIO</span>
              </div>

              <div className="cutin-title-row">
                <img
                  className="cutin-crest"
                  src={`${import.meta.env.BASE_URL}pt-logo.svg`}
                  alt=""
                  width="42"
                  height="42"
                />
                <span className="cutin-name">PHAWAT</span>
                <span className="cutin-thai">ภวัต</span>
              </div>

              <div className="cutin-sub">CUSTOMER SERVICE · COMPUTER SCIENCE</div>
            </div>

            <div className="cutin-kinetic-stamp">
              <span>READY</span>
            </div>
          </div>

          <div className="cutin-sparks">
            <svg viewBox="0 0 120 80" fill="none" aria-hidden="true">
              <path d="M22 14 L25 22 L33 25 L25 28 L22 36 L19 28 L11 25 L19 22 Z" fill="#e4c59e" />
              <path d="M96 48 L98 54 L104 56 L98 58 L96 64 L94 58 L88 56 L94 54 Z" fill="#73c0d8" />
              <path d="M64 10 L65.5 14.5 L70 16 L65.5 17.5 L64 22 L62.5 17.5 L58 16 L62.5 14.5 Z" fill="#cf8d5c" />
            </svg>
          </div>

          <div className="cutin-meter">
            <div className="cutin-meter-fill" />
          </div>
        </div>
      </div>
    </div>
  );
}
