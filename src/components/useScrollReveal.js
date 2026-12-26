import { useEffect } from "react";

const REVEAL_SELECTOR = [
  ".statement-copy",
  ".statement-art",
  ".fit-strip",
  ".explore-header",
  ".explore-card",
  ".closing-copy",
  ".closing-sig",
  ".about-story .content",
  ".about-signoff",
  ".timeline-item:not(.timeline-item-reveal)",
  ".callout",
  ".projects-cta",
  ".skill-row",
  ".dns-resolver-figure",
  ".skills-note",
  ".contact-intro",
  ".contact-chat-figure",
  ".contact-details",
  ".placeholder-note",
].join(", ");

export default function useScrollReveal(rootRef, pathname) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          el.classList.remove("scroll-reveal-pending");
          el.classList.add("scroll-reveal-visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -32px 0px" },
    );

    const scan = () => {
      const thresholdY = window.innerHeight * 0.94;
      const targets = root.querySelectorAll(REVEAL_SELECTOR);
      for (const el of targets) {
        if (el.dataset.revealBound === "1" || el.classList.contains("scroll-reveal-visible")) continue;
        el.dataset.revealBound = "1";
        const rect = el.getBoundingClientRect();
        if (rect.height > 0 && rect.top > thresholdY) {
          el.classList.add("scroll-reveal-pending");
          observer.observe(el);
        }
      }
    };

    scan();

    const mutationObserver = typeof MutationObserver !== "undefined"
      ? new MutationObserver(() => scan())
      : null;
    mutationObserver?.observe(root, { childList: true, subtree: true });

    return () => {
      mutationObserver?.disconnect();
      observer.disconnect();
    };
  }, [rootRef, pathname]);
}
