import { useEffect, useMemo, useRef, useState } from "react";

/**
 * Progressive ink-writing / terminal-typing reveal that holds the completed
 * phrase for `holdMs` (default 7000ms) before smoothly resetting and looping.
 * Zero external dependencies, CSP-safe, zero layout shift, pauses offscreen
 * and in hidden tabs, and renders statically under prefers-reduced-motion.
 */
export default function WriteReveal({
  text,
  segments,
  holdMs = 7000,
  charMs,
  resetMs = 460,
  pauseBeforeRewriteMs = 280,
  variant = "ink",
  className = "",
}) {
  const rootRef = useRef(null);
  const stepMs = charMs ?? (variant === "terminal" ? 72 : 68);

  const chars = useMemo(() => {
    const list = [];
    const parts = segments && segments.length > 0 ? segments : [{ text: text || "", className: "" }];
    for (const part of parts) {
      for (const ch of Array.from(part.text || "")) {
        list.push({ ch, className: part.className || "" });
      }
    }
    return list;
  }, [text, segments]);

  const fullText = useMemo(() => chars.map((item) => item.ch).join(""), [chars]);
  const total = chars.length;

  const [reducedMotion, setReducedMotion] = useState(() => (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ));
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(() => (
    typeof document === "undefined" || !document.hidden
  ));

  // phase: "writing" | "holding" | "fading" | "paused"
  const [phase, setPhase] = useState(() => (reducedMotion ? "holding" : "writing"));
  const [shown, setShown] = useState(() => (reducedMotion ? total : 0));

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      const reduced = mq.matches;
      setReducedMotion(reduced);
      if (reduced) {
        setPhase("holding");
        setShown(total);
      }
    };
    onChange();
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, [total]);

  useEffect(() => {
    if (reducedMotion) {
      setPhase("holding");
      setShown(total);
    } else {
      setPhase("writing");
      setShown(0);
    }
  }, [fullText, total, reducedMotion]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setInView(visible);
      },
      { threshold: 0.15 },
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
    if (reducedMotion || !inView || !pageVisible || total === 0) return undefined;

    let timer = 0;
    if (phase === "writing") {
      if (shown < total) {
        const nextChar = chars[shown]?.ch;
        const jitter = nextChar === " " ? stepMs * 0.55 : stepMs;
        timer = window.setTimeout(() => setShown((n) => Math.min(total, n + 1)), jitter);
      } else {
        setPhase("holding");
      }
    } else if (phase === "holding") {
      timer = window.setTimeout(() => setPhase("fading"), holdMs);
    } else if (phase === "fading") {
      timer = window.setTimeout(() => {
        setShown(0);
        setPhase("paused");
      }, resetMs);
    } else if (phase === "paused") {
      timer = window.setTimeout(() => setPhase("writing"), pauseBeforeRewriteMs);
    }

    return () => window.clearTimeout(timer);
  }, [phase, shown, total, chars, stepMs, holdMs, resetMs, pauseBeforeRewriteMs, reducedMotion, inView, pageVisible]);

  const words = useMemo(() => {
    const groups = [];
    let currentWord = [];
    chars.forEach((item, idx) => {
      if (item.ch === " ") {
        if (currentWord.length > 0) {
          groups.push({ type: "word", items: currentWord });
          currentWord = [];
        }
        groups.push({ type: "space", item, idx });
      } else {
        currentWord.push({ item, idx });
      }
    });
    if (currentWord.length > 0) {
      groups.push({ type: "word", items: currentWord });
    }
    return groups;
  }, [chars]);

  if (reducedMotion) {
    return (
      <span ref={rootRef} className={`write-reveal write-reveal-${variant} is-static ${className}`.trim()}>
        {segments && segments.length > 0
          ? segments.map((seg, i) => <span key={i} className={seg.className || undefined}>{seg.text}</span>)
          : fullText}
      </span>
    );
  }

  const headIndex = shown > 0 ? shown - 1 : -1;
  const isFading = phase === "fading";
  const isHolding = phase === "holding";

  const renderChar = (item, idx) => {
    const isVisible = idx < shown && !isFading;
    const isHead = !isFading && (
      (phase === "writing" && idx === headIndex) ||
      (variant === "terminal" && isHolding && idx === total - 1)
    );
    const isSpace = item.ch === " ";
    return (
      <span
        key={idx}
        className={[
          "write-char",
          isSpace ? "is-space" : "is-glyph",
          isVisible ? "is-written" : "is-pending",
          isHead ? "is-head" : "",
          item.className,
        ].filter(Boolean).join(" ")}
      >
        {item.ch}
      </span>
    );
  };

  return (
    <span
      ref={rootRef}
      className={`write-reveal write-reveal-${variant}${isFading ? " is-fading" : ""}${isHolding ? " is-holding" : ""} ${className}`.trim()}
    >
      <span className="sr-only">{fullText}</span>
      <span className="write-reveal-visual" aria-hidden="true">
        {words.map((group, gIdx) => (
          group.type === "space"
            ? renderChar(group.item, group.idx)
            : (
              <span key={`w-${gIdx}`} className="write-word">
                {group.items.map(({ item, idx }) => renderChar(item, idx))}
              </span>
            )
        ))}
      </span>
    </span>
  );
}
