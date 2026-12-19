import { useEffect, useId, useRef, useState } from "react";

/**
 * Hand-crafted animated SVG signature for Phawat Tanajiranon.
 *
 * Uses normalized `pathLength="100"` strokes driven by pure CSS keyframes
 * (2.6s pen draw → 7.0s hold → 0.55s fade → 0.35s pause = 10.5s infinite loop).
 * Pauses offscreen via IntersectionObserver, zero external dependencies,
 * 100% CSP-safe, and renders statically under prefers-reduced-motion.
 */

const STROKES = [
  { id: "p-stem", d: "M 64 28 C 57 52, 50 76, 42 100", width: 4.4 },
  { id: "p-bowl", d: "M 34 45 C 40 18, 86 12, 104 28 C 117 40, 105 63, 74 65 C 59 66, 49 61, 47 56", width: 4.1 },
  { id: "h", d: "M 102 84 C 114 66, 128 38, 132 24 C 134 18, 125 18, 121 28 C 115 44, 107 68, 102 86 C 109 70, 124 56, 135 58 C 144 60, 138 77, 137 83 C 137 87, 144 87, 152 79", width: 3.5 },
  { id: "a1", d: "M 184 61 C 175 53, 156 59, 152 74 C 149 85, 160 89, 172 82 C 180 77, 185 67, 186 59 C 184 71, 181 80, 183 85 C 185 88, 192 86, 199 78", width: 3.5 },
  { id: "w", d: "M 200 60 C 197 72, 196 84, 204 86 C 213 87, 222 73, 227 61 C 224 73, 223 85, 232 86 C 242 87, 252 73, 257 60 C 256 68, 258 74, 265 73", width: 3.5 },
  { id: "a2", d: "M 294 61 C 285 53, 266 59, 262 74 C 259 85, 270 89, 282 82 C 290 77, 295 67, 296 59 C 294 71, 291 80, 293 85 C 295 88, 303 85, 311 76", width: 3.5 },
  { id: "t-stem", d: "M 328 30 C 322 50, 314 72, 313 82 C 312 88, 322 89, 336 77", width: 3.6 },
  { id: "t-bar", d: "M 304 49 C 322 45, 344 41, 362 39", width: 3.1 },
  { id: "swash", d: "M 38 117 C 118 102, 236 96, 338 107 C 370 110, 391 96, 392 75 C 392 59, 381 48, 368 48", width: 2.5 },
  { id: "arc-arrow", d: "M 374 43 L 365 48 L 373 55", width: 2.2 },
];

export default function SignatureMark({
  caption = "PHAWAT TANAJIRANON",
  subtag = "ภวัต · TH",
  className = "",
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `sig-ink-${uid}`;
  const swashGradId = `sig-swash-${uid}`;
  const rootRef = useRef(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <figure
      ref={rootRef}
      className={`sig-mark${inView ? " is-playing" : " is-paused"} ${className}`.trim()}
      aria-label={`Animated calligraphic signature of ${caption || "Phawat Tanajiranon"}`}
    >
      <svg
        className="sig-svg"
        viewBox="0 0 420 138"
        role="img"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="34" y1="0" x2="388" y2="0">
            <stop offset="0%" stopColor="#d9e2e7" />
            <stop offset="48%" stopColor="#e4c59e" />
            <stop offset="100%" stopColor="#cf8d5c" />
          </linearGradient>
          <linearGradient id={swashGradId} gradientUnits="userSpaceOnUse" x1="38" y1="0" x2="394" y2="0">
            <stop offset="0%" stopColor="#73c0d8" />
            <stop offset="52%" stopColor="#cf8d5c" />
            <stop offset="100%" stopColor="#e4c59e" />
          </linearGradient>
        </defs>

        <g className="sig-stage">
          {/* Companion bilingual micro-stamp nested in the upper negative space */}
          <g className="sig-ribbon" transform="rotate(-3.2 222 29)">
            <line x1="160" y1="29" x2="178" y2="29" stroke="#b6815b" strokeWidth="1" opacity="0.65" />
            <text x="222" y="33" textAnchor="middle" className="sig-ribbon-text">
              {subtag}
            </text>
            <line x1="266" y1="29" x2="284" y2="29" stroke="#b6815b" strokeWidth="1" opacity="0.65" />
          </g>

          {/* Calligraphic pen strokes */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {STROKES.map((stroke) => {
              const isSwash = stroke.id === "swash" || stroke.id === "arc-arrow";
              return (
                <path
                  key={stroke.id}
                  className={`sig-stroke sig-stroke-${stroke.id}`}
                  d={stroke.d}
                  pathLength="100"
                  stroke={isSwash ? `url(#${swashGradId})` : `url(#${gradId})`}
                  strokeWidth={stroke.width}
                />
              );
            })}
          </g>

          {/* 4-point diamond sparks */}
          <g className="sig-sparks">
            <path
              d="M 22 70 Q 24 78 32 80 Q 24 82 22 90 Q 20 82 12 80 Q 20 78 22 70 Z"
              fill="#cf8d5c"
            />
            <path
              d="M 380 22 Q 382 30 390 32 Q 382 34 380 42 Q 378 34 370 32 Q 378 30 380 22 Z"
              fill="none"
              stroke="#e4c59e"
              strokeWidth="1.4"
            />
            <circle cx="356" cy="94" r="2.2" fill="#7ec699" />
          </g>
        </g>
      </svg>
      {caption && <figcaption className="sig-caption">{caption}</figcaption>}
    </figure>
  );
}
