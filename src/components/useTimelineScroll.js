import { useEffect, useRef, useState } from "react";

export default function useTimelineScroll(milestonesLength) {
  const timelineRef = useRef(null);
  const stepRefs = useRef([]);
  const manualTimelineUntilRef = useRef(0);
  const manualScrollYRef = useRef(null);
  const lastSegRef = useRef({ seg0: "", seg1: "" });
  const [activeMilestone, setActiveMilestone] = useState(milestonesLength > 1 ? 1 : 0);

  const selectMilestone = (idx, isManual = false) => {
    setActiveMilestone(idx);
    if (isManual) {
      manualTimelineUntilRef.current = performance.now() + 1400;
      manualScrollYRef.current = typeof window !== "undefined" ? window.scrollY : null;
      const el = timelineRef.current;
      if (el && window.matchMedia("(max-width: 800px)").matches) {
        const seg0 = idx >= 1 ? "1" : "0";
        const seg1 = idx >= 2 ? "1" : "0";
        el.style.setProperty("--seg-0", seg0);
        el.style.setProperty("--seg-1", seg1);
        lastSegRef.current.seg0 = seg0;
        lastSegRef.current.seg1 = seg1;
      }
    }
  };

  const handleStepKeyDown = (event, idx) => {
    let nextIdx = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIdx = (idx + 1) % milestonesLength;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIdx = (idx - 1 + milestonesLength) % milestonesLength;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = milestonesLength - 1;
    }
    if (nextIdx === null) return;
    event.preventDefault();
    selectMilestone(nextIdx, true);
    stepRefs.current[nextIdx]?.focus();
  };

  useEffect(() => {
    const el = timelineRef.current;
    if (!el || typeof window === "undefined") return undefined;

    const mobileQuery = window.matchMedia("(max-width: 800px)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let inView = true;

    const syncFromScroll = () => {
      rafId = 0;
      const lastSeg = lastSegRef.current;
      if (!mobileQuery.matches) {
        if (lastSeg.seg0 || lastSeg.seg1) {
          el.style.removeProperty("--seg-0");
          el.style.removeProperty("--seg-1");
          lastSeg.seg0 = "";
          lastSeg.seg1 = "";
        }
        return;
      }
      if (reducedQuery.matches) {
        if (manualScrollYRef.current === null && (lastSeg.seg0 !== "1" || lastSeg.seg1 !== "1")) {
          el.style.setProperty("--seg-0", "1");
          el.style.setProperty("--seg-1", "1");
          lastSeg.seg0 = "1";
          lastSeg.seg1 = "1";
          setActiveMilestone(Math.max(0, milestonesLength - 1));
        }
        return;
      }
      if (!inView || performance.now() < manualTimelineUntilRef.current) return;
      if (manualScrollYRef.current !== null) {
        if (Math.abs(window.scrollY - manualScrollYRef.current) < 48) return;
        manualScrollYRef.current = null;
      }

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startY = vh * 0.78;
      const endY = vh * 0.28;
      const totalSpan = Math.max(1, startY - endY + rect.height * 0.45);
      const traveled = startY - rect.top;
      const progress = Math.min(1, Math.max(0, traveled / totalSpan));

      const seg0 = Math.min(1, Math.max(0, progress * 2)).toFixed(3);
      const seg1 = Math.min(1, Math.max(0, (progress - 0.5) * 2)).toFixed(3);
      if (seg0 !== lastSeg.seg0) {
        el.style.setProperty("--seg-0", seg0);
        lastSeg.seg0 = seg0;
      }
      if (seg1 !== lastSeg.seg1) {
        el.style.setProperty("--seg-1", seg1);
        lastSeg.seg1 = seg1;
      }

      const nextActive = progress < 0.36 ? 0 : progress < 0.84 ? 1 : 2;
      setActiveMilestone((prev) => (prev === nextActive ? prev : nextActive));
    };

    const scheduleSync = () => {
      if (!inView && mobileQuery.matches) return;
      if (reducedQuery.matches) {
        syncFromScroll();
        return;
      }
      if (!rafId) rafId = window.requestAnimationFrame(syncFromScroll);
    };

    const observer = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(
          (entries) => {
            inView = entries.some((entry) => entry.isIntersecting);
            if (inView) scheduleSync();
          },
          { rootMargin: "120px 0px" },
        )
      : null;
    observer?.observe(el);

    syncFromScroll();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });
    mobileQuery.addEventListener?.("change", scheduleSync);
    reducedQuery.addEventListener?.("change", scheduleSync);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      mobileQuery.removeEventListener?.("change", scheduleSync);
      reducedQuery.removeEventListener?.("change", scheduleSync);
    };
  }, [milestonesLength]);

  return { timelineRef, stepRefs, activeMilestone, selectMilestone, handleStepKeyDown };
}
