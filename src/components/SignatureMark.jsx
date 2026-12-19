import { useEffect, useId, useRef, useState } from "react";

/**
 * Hand-crafted animated SVG signature for Phawat Tanajiranon.
 *
 * Adapted from kinetic signature/logotype principles:
 * - Continuous calligraphic pen strokes with a sweeping baseline swash and open terminal arc
 * - Companion bilingual micro-stamp nested in the upper negative space
 * - Sharp 4-point diamond sparks echoing the site's Metaphor × Deadlock geometry
 * - Real SVG `stroke-dashoffset` pen-writing animation: draws smoothly, holds 7s, then loops
 * - Zero external dependencies, 100% CSP-safe, pauses offscreen/hidden, static under reduced-motion
 */

const STROKES = [
  // 1. Capital P — stem downstroke
  {
    id: "p-stem",
    d: "M 64 28 C 57 52, 50 76, 42 100",
    width: 4.4,
    start: 0.0,
    dur: 0.34,
  },
  // 2. Capital P — sweeping calligraphic loop & bowl
  {
    id: "p-bowl",
    d: "M 34 45 C 40 18, 86 12, 104 28 C 117 40, 105 63, 74 65 C 59 66, 49 61, 47 56",
    width: 4.1,
    start: 0.24,
    dur: 0.44,
  },
  // 3. Cursive "h" — tall ascender loop + arch into ligature
  {
    id: "h",
    d: "M 102 84 C 114 66, 128 38, 132 24 C 134 18, 125 18, 121 28 C 115 44, 107 68, 102 86 C 109 70, 124 56, 135 58 C 144 60, 138 77, 137 83 C 137 87, 144 87, 152 79",
    width: 3.5,
    start: 0.56,
    dur: 0.42,
  },
  // 4. Cursive "a" — oval counter + downstroke
  {
    id: "a1",
    d: "M 184 61 C 175 53, 156 59, 152 74 C 149 85, 160 89, 172 82 C 180 77, 185 67, 186 59 C 184 71, 181 80, 183 85 C 185 88, 192 86, 199 78",
    width: 3.5,
    start: 0.88,
    dur: 0.32,
  },
  // 5. Cursive "w" — twin fluid valleys
  {
    id: "w",
    d: "M 200 60 C 197 72, 196 84, 204 86 C 213 87, 222 73, 227 61 C 224 73, 223 85, 232 86 C 242 87, 252 73, 257 60 C 256 68, 258 74, 265 73",
    width: 3.5,
    start: 1.12,
    dur: 0.36,
  },
  // 6. Cursive "a" — second oval bowl
  {
    id: "a2",
    d: "M 294 61 C 285 53, 266 59, 262 74 C 259 85, 270 89, 282 82 C 290 77, 295 67, 296 59 C 294 71, 291 80, 293 85 C 295 88, 303 85, 311 76",
    width: 3.5,
    start: 1.4,
    dur: 0.32,
  },
  // 7. Cursive "t" — tall stem + upward exit flick
  {
    id: "t-stem",
    d: "M 328 30 C 322 50, 314 72, 313 82 C 312 88, 322 89, 336 77",
    width: 3.6,
    start: 1.64,
    dur: 0.28,
  },
  // 8. Kinetic "t" crossbar slash
  {
    id: "t-bar",
    d: "M 304 49 C 322 45, 344 41, 362 39",
    width: 3.1,
    start: 1.84,
    dur: 0.2,
  },
  // 9. Sweeping curved baseline swash ending in an open orbital arc + directional nib
  {
    id: "swash",
    d: "M 38 117 C 118 102, 236 96, 338 107 C 370 110, 391 96, 392 75 C 392 59, 381 48, 368 48",
    width: 2.5,
    start: 1.94,
    dur: 0.56,
  },
  // 10. Crisp terminal directional arrowhead along the arc
  {
    id: "arc-arrow",
    d: "M 374 43 L 365 48 L 373 55",
    width: 2.2,
    start: 2.38,
    dur: 0.18,
  },
];

const DRAW_TOTAL_MS = 2650;
const FADE_MS = 520;
const PAUSE_MS = 380;

export default function SignatureMark({
  holdMs = 7000,
  caption = "PHAWAT TANAJIRANON",
  subtag = "ภวัต · TH",
  className = "",
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `sig-ink-${uid}`;
  const swashGradId = `sig-swash-${uid}`;
  const rootRef = useRef(null);
  const pathRefs = useRef([]);
  const [lengths, setLengths] = useState([]);

  const [reducedMotion, setReducedMotion] = useState(() => (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ));
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => (
    typeof document === "undefined" || !document.hidden
  ));

  // phase: "idle" | "drawing" | "holding" | "fading" | "paused"
  const [phase, setPhase] = useState(() => (reducedMotion ? "holding" : "idle"));

  useEffect(() => {
    setLengths(
      STROKES.map((_, i) => {
        const el = pathRefs.current[i];
        return el ? Math.ceil(el.getTotalLength()) : 300;
      }),
    );
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      const reduced = mq.matches;
      setReducedMotion(reduced);
      if (reduced) setPhase("holding");
    };
    onChange();
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setInView(visible);
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return undefined;
    const onVis = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (reducedMotion || !inView || !pageVisible) return undefined;

    let timer = 0;
    if (phase === "idle") {
      // One short tick lets the initial hidden dashoffset commit cleanly before animating
      timer = window.setTimeout(() => setPhase("drawing"), 60);
    } else if (phase === "drawing") {
      timer = window.setTimeout(() => setPhase("holding"), DRAW_TOTAL_MS);
    } else if (phase === "holding") {
      timer = window.setTimeout(() => setPhase("fading"), holdMs);
    } else if (phase === "fading") {
      timer = window.setTimeout(() => setPhase("paused"), FADE_MS);
    } else if (phase === "paused") {
      timer = window.setTimeout(() => setPhase("drawing"), PAUSE_MS);
    }

    return () => window.clearTimeout(timer);
  }, [phase, holdMs, reducedMotion, inView, pageVisible]);

  const isDrawn = reducedMotion || phase === "drawing" || phase === "holding";
  const isFading = !reducedMotion && phase === "fading";
  const showAccents = reducedMotion || phase === "drawing" || phase === "holding";

  return (
    <figure
      ref={rootRef}
      className={`sig-mark${isDrawn ? " is-drawn" : ""}${isFading ? " is-fading" : ""}${reducedMotion ? " is-static" : ""} ${className}`.trim()}
      aria-label={`Animated calligraphic signature of ${caption}`}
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

        {/* Companion bilingual micro-stamp nested in the upper negative space */}
        <g
          className="sig-ribbon"
          transform="rotate(-3.2 222 29)"
          style={{
            opacity: showAccents && !isFading ? 1 : 0,
            transition: reducedMotion
              ? "none"
              : isFading
                ? `opacity ${FADE_MS}ms ease`
                : "opacity 0.45s ease 1.45s",
          }}
        >
          <line x1="160" y1="29" x2="178" y2="29" stroke="#b6815b" strokeWidth="1" opacity="0.65" />
          <text
            x="222"
            y="33"
            textAnchor="middle"
            className="sig-ribbon-text"
          >
            {subtag}
          </text>
          <line x1="266" y1="29" x2="284" y2="29" stroke="#b6815b" strokeWidth="1" opacity="0.65" />
        </g>

        {/* Calligraphic pen strokes */}
        <g
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            opacity: isFading ? 0 : 1,
            transition: reducedMotion ? "none" : isFading ? `opacity ${FADE_MS}ms ease` : "none",
          }}
        >
          {STROKES.map((stroke, idx) => {
            const len = lengths[idx] || 300;
            const isSwash = stroke.id === "swash" || stroke.id === "arc-arrow";
            return (
              <path
                key={stroke.id}
                ref={(el) => { pathRefs.current[idx] = el; }}
                d={stroke.d}
                stroke={isSwash ? `url(#${swashGradId})` : `url(#${gradId})`}
                strokeWidth={stroke.width}
                style={{
                  strokeDasharray: len,
                  strokeDashoffset: isDrawn ? 0 : len,
                  transition: reducedMotion
                    ? "none"
                    : phase === "drawing"
                      ? `stroke-dashoffset ${stroke.dur}s cubic-bezier(0.32, 0.08, 0.24, 1) ${stroke.start}s`
                      : "none",
                }}
              />
            );
          })}
        </g>

        {/* 4-point diamond sparks (Metaphor × reference star rhythm) */}
        <g
          className="sig-sparks"
          style={{
            opacity: showAccents && !isFading ? 1 : 0,
            transition: reducedMotion
              ? "none"
              : isFading
                ? `opacity ${FADE_MS}ms ease`
                : "opacity 0.4s ease 2.25s",
          }}
        >
          {/* Left solid caramel spark */}
          <path
            d="M 22 70 Q 24 78 32 80 Q 24 82 22 90 Q 20 82 12 80 Q 20 78 22 70 Z"
            fill="#cf8d5c"
          />
          {/* Top-right hollow sand diamond spark */}
          <path
            d="M 380 22 Q 382 30 390 32 Q 382 34 380 42 Q 378 34 370 32 Q 378 30 380 22 Z"
            fill="none"
            stroke="#e4c59e"
            strokeWidth="1.4"
          />
          {/* Small sage accent dot near terminal arc */}
          <circle cx="356" cy="94" r="2.2" fill="#7ec699" />
        </g>
      </svg>
      {caption && <figcaption className="sig-caption">{caption}</figcaption>}
    </figure>
  );
}
