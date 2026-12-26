import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const TOTAL_DURATION_MS = 1580;

/**
 * Atlus-inspired (Metaphor × Persona) twin-blade cut-in intro with Phawat's portrait
 * breaking cleanly above the caramel slash on the right. Plays on every load/reload of
 * the main home page and never replays during in-app route transitions.
 */
export default function CutInLoader() {
  const { pathname } = useLocation();
  const [active, setActive] = useState(() => {
    if (typeof window === "undefined") return false;
    if (pathname !== "/") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (!active) return undefined;
    if (pathname !== "/") {
      setActive(false);
      return undefined;
    }
    const timer = window.setTimeout(() => setActive(false), TOTAL_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [active, pathname]);

  if (!active || pathname !== "/") return null;

  return (
    <div className="cutin-overlay" aria-hidden="true">
      <div className="cutin-backdrop" />

      <div className="cutin-stage">
        {/* Top torn-blade band: warm caramel block slamming left → right */}
        <div className="cutin-blade cutin-blade-primary">
          <div className="cutin-blade-texture" />
          <div className="cutin-blade-sheen" />
          <div className="cutin-blade-content">
            <span className="cutin-word-main">PHAWAT</span>
          </div>
        </div>

        {/* Diagonal razor divider flashing between the two bands */}
        <div className="cutin-razor-line" />

        {/* Lower torn-blade band: stark deep-slate block slamming right → left */}
        <div className="cutin-blade cutin-blade-secondary">
          <div className="cutin-blade-content cutin-blade-content-sub">
            <span className="cutin-word-thai">ภวัต</span>
            <span className="cutin-word-sep" />
            <span className="cutin-word-last">TANAJIRANON</span>
          </div>
        </div>

        {/* Upright pop-out portrait rising cleanly out of the twin slash on the right */}
        <div className="cutin-character-track">
          <div className="cutin-character-mask">
            <img
              className="cutin-character-img"
              src={`${import.meta.env.BASE_URL}images/phawat-cutout.png`}
              alt=""
              width="600"
              height="600"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
