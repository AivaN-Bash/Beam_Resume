import { useEffect } from "react";

const REVEAL_GROUPS = [
  [
    "left",
    [
      ".statement-copy",
      ".timeline-entry-copy",
      ".project-copy",
      ".contact-chat-figure",
      ".closing-copy",
    ].join(", "),
  ],
  [
    "right",
    [
      ".statement-art",
      ".timeline-illustration",
      ".project-art-figure",
      ".contact-details",
      ".closing-sig",
    ].join(", "),
  ],
  [
    "up",
    [
      ".fit-strip",
      ".explore-header",
      ".explore-card",
      ".about-story .content",
      ".about-signoff",
      ".callout",
      ".projects-cta",
      ".skill-row",
      ".dns-resolver-figure",
      ".skills-note",
      ".contact-intro",
      ".placeholder-note",
    ].join(", "),
  ],
];

export default function useScrollReveal(rootRef, pathname) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (typeof IntersectionObserver === "undefined") return undefined;

    const revealElement = (el) => {
      el.classList.remove("scroll-reveal-pending");
      el.classList.add("scroll-reveal-visible");
      observer.unobserve(el);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          revealElement(entry.target);
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -10% 0px" },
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
          if (el.dataset.revealBound === "1" || el.classList.contains("scroll-reveal-visible")) continue;
          el.dataset.revealBound = "1";
          const rect = el.getBoundingClientRect();
          if (rect.height > 0 && rect.top > thresholdY) {
            el.dataset.reveal = dir;
            el.classList.add("scroll-reveal-pending");
            observer.observe(el);
          }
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
      observer.disconnect();
    };
  }, [rootRef, pathname]);
}
