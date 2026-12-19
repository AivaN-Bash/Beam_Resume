import { useEffect, useState } from "react";

const TOTAL_DURATION_MS = 1180;

/**
 * Atlus-inspired (Metaphor × Persona) twin-blade typographic cut-in intro.
 * Pure stark color-blocking, jagged ink-tear silhouettes, and counter-sliding kinetic type
 * adapted to Phawat's nocturnal obsidian, warm caramel, and sunlit sand palette.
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
      <div className="cutin-backdrop" />

      <div className="cutin-stage">
        {/* Top torn-blade band: warm caramel block slamming left → right */}
        <div className="cutin-blade cutin-blade-primary">
          <div className="cutin-blade-texture" />
          <div className="cutin-blade-content">
            <span className="cutin-word-main">PHAWAT</span>
          </div>
        </div>

        {/* Diagonal razor cut divider flashing between the two bands */}
        <div className="cutin-razor-line" />

        {/* Lower torn-blade band: stark obsidian-sand block slamming right → left */}
        <div className="cutin-blade cutin-blade-secondary">
          <div className="cutin-blade-content cutin-blade-content-sub">
            <span className="cutin-word-thai">ภวัต</span>
            <span className="cutin-word-sep" />
            <span className="cutin-word-last">TANAJIRANON</span>
          </div>
        </div>

        {/* Frame-breaking foreground Atlus-style tapered blade shards & Metaphor diamond crest */}
        <svg
          className="cutin-foreground-slash"
          viewBox="0 0 1200 420"
          preserveAspectRatio="xMaxYMid meet"
          fill="none"
          aria-hidden="true"
        >
          {/* Tapered razor shards breaking cleanly past both bands (sharp needle tips, never box-clipped) */}
          <polygon
            className="cutin-shard cutin-shard-1"
            points="1008,24 1068,8 880,398 848,412"
            fill="#e4c59e"
            fillOpacity="0.12"
          />
          <polygon
            className="cutin-shard cutin-shard-2"
            points="1028,14 1046,20 868,406 854,398"
            fill="#e4c59e"
          />
          <polygon
            className="cutin-shard cutin-shard-3"
            points="1062,32 1072,38 906,386 898,380"
            fill="#73c0d8"
          />
          {/* Metaphor-style sharp geometric diamond reticle */}
          <g className="cutin-reticle" transform="translate(958 210)">
            <polygon points="0,-54 54,0 0,54 -54,0" stroke="#01040e" strokeWidth="10" />
            <polygon points="0,-54 54,0 0,54 -54,0" stroke="#e4c59e" strokeWidth="2.5" fill="#01040e" fillOpacity="0.92" />
            <polygon points="0,-32 32,0 0,32 -32,0" stroke="#cf8d5c" strokeWidth="1.6" />
            <polygon points="0,-9 9,0 0,9 -9,0" fill="#e4c59e" />
          </g>
        </svg>
      </div>
    </div>
  );
}
