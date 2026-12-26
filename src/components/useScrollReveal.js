import { useEffect } from "react";

const REVEAL_GROUPS = [
  [
    "up",
    [
      ".statement-copy",
      ".fit-strip",
      ".explore-header",
      ".explore-card",
      ".closing-copy",
      ".about-story .content",
      ".about-signoff",
      ".timeline-entry-copy",
      ".project-copy",
      ".callout",
      ".projects-cta",
      ".skill-row",
      ".dns-resolver-figure",
      ".skills-note",
      ".contact-intro",
      ".contact-chat-figure",
      ".placeholder-note",
    ].join(", "),
  ],
  [
    "up-delayed",
    [
      ".statement-art",
      ".timeline-illustration",
      ".project-art-figure",
      ".contact-details",
      ".closing-sig",
    ].join(", "),
  ],
];

export default function useScrollReveal(rootRef, pathname) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (typeof IntersectionObserver === "undefined") return undefined;

    const observed = new WeakSet();

    const revealElement = (el) => {
      if (!el.classList.contains("scroll-reveal-pending")) return;
      el.classList.remove("scroll-reveal-pending");
      el.classList.add("scroll-reveal-visible");
    };

    const resetElement = (el) => {
      el.classList.remove("scroll-reveal-visible");
      el.classList.add("scroll-reveal-pending");
    };

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          revealElement(entry.target);
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -10% 0px" },
    );

    const resetObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) continue;
          if (entry.boundingClientRect.top > window.innerHeight) {
            resetElement(entry.target);
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px 16px 0px" },
    );

    const handleScrollBottom = () => {
      if (window.scrollY + window.innerHeight < document.documentElement.scrollHeight - 48) return;
      const pending = root.querySelectorAll(".scroll-reveal-pending");
      for (const el of pending) {
        revealElement(el);
      }
    };

    const scan = () => {
      const thresholdY = window.innerHeight * 0.90;
      for (const [dir, selector] of REVEAL_GROUPS) {
        const targets = root.querySelectorAll(selector);
        for (const el of targets) {
          if (el.closest(".timeline-item-reveal")) continue;
          if (observed.has(el)) continue;
          observed.add(el);
          el.dataset.reveal = dir;
          const rect = el.getBoundingClientRect();
          if (rect.height > 0 && rect.top > thresholdY) {
            el.classList.add("scroll-reveal-pending");
          }
          revealObserver.observe(el);
          resetObserver.observe(el);
        }
      }
      handleScrollBottom();
    };

    scan();

    const mutationObserver = typeof MutationObserver !== "undefined"
      ? new MutationObserver(() => scan())
      : null;
    mutationObserver?.observe(root, { childList: true, subtree: true });
    window.addEventListener("scroll", handleScrollBottom, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScrollBottom);
      mutationObserver?.disconnect();
      revealObserver.disconnect();
      resetObserver.disconnect();
    };
  }, [rootRef, pathname]);
}
