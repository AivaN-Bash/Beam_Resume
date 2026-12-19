import { useEffect, useRef, useState } from "react";

const PROGRESS_RING_LENGTH = 135.09;

export default function BackToTop() {
  const sentinelRef = useRef(null);
  const progressRingRef = useRef(null);
  const [pastTop, setPastTop] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const isVisible = pastTop || hasFocus;

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return undefined;

    if (!("IntersectionObserver" in window)) {
      const updateVisibility = () => setPastTop(window.scrollY > 280);
      window.addEventListener("scroll", updateVisibility, { passive: true });
      updateVisibility();
      return () => window.removeEventListener("scroll", updateVisibility);
    }

    const observer = new IntersectionObserver(
      ([entry]) => setPastTop(!entry.isIntersecting),
      { rootMargin: "280px 0px 0px 0px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let animationFrame = 0;
    let scrollableHeight = 0;
    let lastOffset = -1;

    function measureHeight() {
      const documentHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
      );
      scrollableHeight = Math.max(0, documentHeight - window.innerHeight);
    }

    function applyProgress() {
      const progress = scrollableHeight > 0
        ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
        : 0;
      const offset = Math.round(PROGRESS_RING_LENGTH * (1 - progress) * 2) / 2;

      if (offset !== lastOffset) {
        lastOffset = offset;
        progressRingRef.current?.setAttribute("stroke-dashoffset", String(offset));
      }
    }

    function updateProgress() {
      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        applyProgress();
      });
    }

    function handleResize() {
      measureHeight();
      applyProgress();
    }

    measureHeight();
    applyProgress();
    const resizeObserver = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(handleResize)
      : null;
    resizeObserver?.observe(document.documentElement);

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", handleResize);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  function scrollToTop() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelector(".brand")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <>
      <span className="scroll-sentinel" ref={sentinelRef} aria-hidden="true" />
      <button
        className={`back-to-top${isVisible ? " is-visible" : ""}`}
        type="button"
        aria-label="Scroll to top"
        aria-hidden={!isVisible}
        tabIndex={isVisible ? 0 : -1}
        onFocus={() => setHasFocus(true)}
        onBlur={() => setHasFocus(false)}
        onClick={scrollToTop}
      >
        <svg viewBox="0 0 52 52" aria-hidden="true" focusable="false">
          <circle className="back-to-top-track" cx="26" cy="26" r="21.5" />
          <circle
            ref={progressRingRef}
            className="back-to-top-progress"
            cx="26"
            cy="26"
            r="21.5"
            strokeDasharray={PROGRESS_RING_LENGTH}
            strokeDashoffset={PROGRESS_RING_LENGTH}
          />
          <path className="back-to-top-arrow" d="M26 32V20m-8 8 8-8 8 8" />
        </svg>
      </button>
    </>
  );
}
