import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Arrow from "../components/Arrow";
import ExploreAsciiCover from "../components/ExploreAsciiCover";
import HarbourSkylineScene from "../components/HarbourSkylineScene";
import SignatureMark from "../components/SignatureMark";
import ViaductTrainScene from "../components/ViaductTrainScene";
import WriteReveal from "../components/WriteReveal";
import useBilingualToggle from "../components/useBilingualToggle";
import useScrollParallax from "../components/useScrollParallax";
import { projects, skillGroups } from "../data/portfolio";
import { prefetchRoute } from "../utils/routePrefetch";

const exploreCards = [
  {
    to: "/experience",
    path: "~/experience",
    command: "cd experience",
    title: "Experience",
    desc: "Dollywood guest service, hospitality, and Computer Science at ABAC.",
    meta: "USA · Thailand",
    variant: "experience",
  },
  {
    to: "/projects",
    path: "~/projects",
    command: "ls projects",
    title: "Projects",
    desc: "TAeOH, MONO/VAULT, Hall of Fame, hotel kiosk, and interactive tools.",
    meta: `${projects.length} builds`,
    variant: "projects",
  },
  {
    to: "/skills",
    path: "~/skills",
    command: "cat skills",
    title: "Skills",
    desc: "Customer support, React, Java, Python, office suites, and English/Thai.",
    meta: `${skillGroups.length} domains`,
    variant: "skills",
  },
  {
    to: "/contact",
    path: "~/contact",
    command: "ping contact",
    title: "Contact",
    desc: "Open to customer service, hospitality, support, or junior tech roles.",
    meta: "Available now",
    live: true,
    variant: "contact",
  },
];

const credentialMilestones = [
  {
    id: 1,
    slug: "computer-science",
    stamp: "2021 / 2023",
    title: "Computer Science",
    detail: "Three years at ABAC",
    location: "ABAC · Bangna",
    summary: "Studied at Assumption University for three years. Coursework included programming fundamentals and problem solving.",
    highlights: ["3 years coursework", "Java & Python", "Systems & SQL"],
    ctaLabel: "View education",
    ctaTo: "/experience",
    cmd: "open /experience",
  },
  {
    id: 2,
    slug: "dollywood-usa",
    stamp: "Mar–Jun 2023",
    title: "Dollywood · USA",
    detail: "Rental and retail service",
    location: "Pigeon Forge, TN · USA",
    summary: "Helped guests rent scooters, explained how to use them safely, entered bookings, kept records, and prepared equipment for the next day.",
    highlights: ["Guest scooter rentals", "Bookings & records", "U.S. Work & Travel"],
    ctaLabel: "Read experience",
    ctaTo: "/experience",
    cmd: "open /experience",
  },
  {
    id: 3,
    slug: "toeic-810",
    stamp: "CEFR B2",
    title: "TOEIC 810",
    detail: "English · Verified score",
    location: "ETS · Verified Score",
    summary: "Verified CEFR B2 English alongside native Thai — built for clear guest communication, documentation, and cross-cultural teamwork.",
    highlights: ["Score: 810 / 990", "CEFR B2 certified", "English + Thai"],
    ctaLabel: "Explore skills",
    ctaTo: "/skills",
    cmd: "open /skills",
  },
];

const marqueeItems = [
  "Customer service",
  "Computer Science",
  "U.S. work experience",
  "TOEIC 810",
  "English + Thai",
  "Ready to learn",
  "Guest support",
  "Problem solving",
];

export default function Home() {
  const heroRef = useRef(null);
  const timelineRef = useRef(null);
  const stepRefs = useRef([]);
  const manualTimelineUntilRef = useRef(0);
  const manualScrollYRef = useRef(null);
  const [showThaiName, pauseHandlers] = useBilingualToggle();
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [activeMilestone, setActiveMilestone] = useState(1);
  const activeItem = credentialMilestones[activeMilestone] ?? credentialMilestones[0];
  const portraitSrc = `${import.meta.env.BASE_URL}images/phawat-cutout.png`;
  useScrollParallax(heroRef);

  const selectMilestone = (idx, isManual = false) => {
    setActiveMilestone(idx);
    if (isManual) {
      manualTimelineUntilRef.current = performance.now() + 1400;
      manualScrollYRef.current = typeof window !== "undefined" ? window.scrollY : null;
      const el = timelineRef.current;
      if (el && window.matchMedia("(max-width: 800px)").matches) {
        el.style.setProperty("--seg-0", idx >= 1 ? "1" : "0");
        el.style.setProperty("--seg-1", idx >= 2 ? "1" : "0");
      }
    }
  };

  const handleStepKeyDown = (event, idx) => {
    const len = credentialMilestones.length;
    let nextIdx = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIdx = (idx + 1) % len;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIdx = (idx - 1 + len) % len;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = len - 1;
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
    let lastSeg0 = "";
    let lastSeg1 = "";

    const syncFromScroll = () => {
      rafId = 0;
      if (!mobileQuery.matches) {
        if (lastSeg0 || lastSeg1) {
          el.style.removeProperty("--seg-0");
          el.style.removeProperty("--seg-1");
          lastSeg0 = "";
          lastSeg1 = "";
        }
        return;
      }
      if (reducedQuery.matches) {
        if (manualScrollYRef.current === null && (lastSeg0 !== "1" || lastSeg1 !== "1")) {
          el.style.setProperty("--seg-0", "1");
          el.style.setProperty("--seg-1", "1");
          lastSeg0 = "1";
          lastSeg1 = "1";
          setActiveMilestone(2);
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
      if (seg0 !== lastSeg0) {
        el.style.setProperty("--seg-0", seg0);
        lastSeg0 = seg0;
      }
      if (seg1 !== lastSeg1) {
        el.style.setProperty("--seg-1", seg1);
        lastSeg1 = seg1;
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
  }, []);

  return (
    <div className="page home">
      <section className="hero" ref={heroRef}>
        <HarbourSkylineScene />
        <div className="hero-topline">
          <span className="hero-status"><i aria-hidden="true" /> AVAILABLE FOR WORK</span>
        </div>

        <div className="hero-layout">
          <div className="hero-copy">
            <p className="hero-greeting">CUSTOMER SERVICE / COMPUTER SCIENCE</p>
            <div className="hero-heading-layer" data-scroll-parallax="20">
              <h1 className={`hero-name${showThaiName ? " show-thai" : ""}`} {...pauseHandlers}>
                <span className="name-option name-option-english" aria-hidden={showThaiName}>PHAWAT<br/><em>TANAJIRANON</em></span>
                <span className="name-option name-option-thai" lang="th" aria-hidden={!showThaiName}>ภวัต<br/><span>ธนาจิรานนท์</span></span>
              </h1>
            </div>
            <div className="hero-intro">
              <p className="hero-lead">Customer service experience.<br/>A Computer Science foundation.</p>
              <div className="hero-note">
                <p>TOEIC 810 · U.S. work experience · English and Thai.</p>
              </div>
            </div>
            <div className="hero-actions">
              <Link className="button" to="/contact" onPointerEnter={() => prefetchRoute("/contact")} onFocus={() => prefetchRoute("/contact")}>Let’s talk <Arrow /></Link>
              <Link className="text-link" to="/projects" onPointerEnter={() => prefetchRoute("/projects")} onFocus={() => prefetchRoute("/projects")}>Explore my work <Arrow /></Link>
              <SignatureMark className="hero-signature" caption="" />
            </div>
          </div>

          <figure className={`hero-portrait${portraitFailed ? " portrait-unavailable" : ""}`}>
            {!portraitFailed && (
              <img
                src={portraitSrc}
                alt="Phawat in graduation attire"
                width="512"
                height="512"
                data-scroll-parallax="7"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                onError={() => setPortraitFailed(true)}
              />
            )}
            {portraitFailed && <div className="portrait-placeholder" aria-hidden="true">PT</div>}
            <figcaption><span>PORTRAIT</span><span>THAILAND</span></figcaption>
          </figure>
        </div>
      </section>

      <div className="home-marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div className="marquee-group" key={group}>
              {marqueeItems.map((item) => (
                <span className="marquee-item" key={item}>
                  <i className="marquee-mark" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="statement section">
        <div className="statement-layout">
          <div className="statement-copy">
            <h2>Customer service experience with a <em><WriteReveal text="technical mindset." holdMs={7000} variant="ink" /></em></h2>
            <p className="large-copy">I have worked with customers in the United States and Thailand, and studied Computer Science at ABAC. I am comfortable explaining a process, keeping track of details, and learning the software behind the work.</p>
            <Link className="text-link" to="/about" onPointerEnter={() => prefetchRoute("/about")} onFocus={() => prefetchRoute("/about")}>Read my story <Arrow/></Link>
          </div>
          <figure className="statement-art">
            <ViaductTrainScene />
            <figcaption><span>VIADUCT STUDY / 01</span><span>STEAM · STONE</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="fit-strip section" aria-label="Key milestones">
        <ol className="fact-timeline" ref={timelineRef}>
          {credentialMilestones.map((item, idx) => {
            const isReached = idx <= activeMilestone;
            const isActive = idx === activeMilestone;
            const isSegmentDone = idx < activeMilestone;
            return (
              <li
                key={item.id}
                className={`fact-step${isReached ? " is-reached" : ""}${isActive ? " is-active" : ""}${isSegmentDone ? " is-segment-done" : ""}`}
              >
                <span className="fact-step-track" aria-hidden="true">
                  <span className="fact-step-node" />
                  <span className="fact-step-rail" />
                </span>
                <button
                  ref={(node) => { stepRefs.current[idx] = node; }}
                  type="button"
                  className="fact-step-trigger"
                  aria-current={isActive ? "step" : undefined}
                  aria-expanded={isActive}
                  aria-controls={`milestone-mobile-${item.id}`}
                  onMouseEnter={() => selectMilestone(idx, false)}
                  onFocus={() => selectMilestone(idx, false)}
                  onClick={() => selectMilestone(idx, true)}
                  onKeyDown={(event) => handleStepKeyDown(event, idx)}
                >
                  <span className="fact-step-date">{item.stamp}</span>
                  <span className="fact-step-copy">
                    <strong className="fact-step-title">{item.title}</strong>
                    <span className="fact-step-desc">{item.detail}</span>
                  </span>
                </button>
                <div
                  id={`milestone-mobile-${item.id}`}
                  className="fact-step-mobile-detail"
                  aria-hidden={!isActive}
                >
                  <div className="fact-step-mobile-detail-inner">
                    <span className="fact-detail-loc">{item.location}</span>
                    <p className="fact-detail-summary">{item.summary}</p>
                    <ul className="fact-detail-chips" aria-label={`${item.title} highlights`}>
                      {item.highlights.map((chip) => (
                        <li key={chip}>{chip}</li>
                      ))}
                    </ul>
                    <Link
                      className="text-link fact-detail-link"
                      to={item.ctaTo}
                      tabIndex={isActive ? 0 : -1}
                      onPointerEnter={() => prefetchRoute(item.ctaTo)}
                      onFocus={() => prefetchRoute(item.ctaTo)}
                    >
                      {item.ctaLabel} <Arrow />
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div
          className="fact-detail-panel"
          data-step={activeMilestone}
          role="region"
          aria-live="polite"
          aria-label="Selected milestone details"
        >
          <div className="fact-term-bar" aria-hidden="true">
            <span className="fact-term-bar-left">
              <span className="fact-term-prompt">❯</span>
              <span className="fact-term-path">~/milestones/{activeItem.slug}</span>
            </span>
            <span className="fact-term-stamp">{activeItem.stamp}</span>
          </div>
          <div key={activeMilestone} className="fact-term-body">
            <dl className="fact-term-rows">
              <div className="fact-term-row">
                <dt>loc</dt>
                <dd className="fact-term-loc">{activeItem.location}</dd>
              </div>
              <div className="fact-term-row">
                <dt>log</dt>
                <dd className="fact-term-log">{activeItem.summary}</dd>
              </div>
              <div className="fact-term-row">
                <dt>tag</dt>
                <dd>
                  <ul className="fact-term-tags" aria-label={`${activeItem.title} highlights`}>
                    {activeItem.highlights.map((chip) => (
                      <li key={chip}>{chip}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
          <div className="fact-term-footer">
            <span className="fact-term-shell" aria-hidden="true">zsh · utf-8</span>
            <Link
              className="fact-term-cta"
              to={activeItem.ctaTo}
              onPointerEnter={() => prefetchRoute(activeItem.ctaTo)}
              onFocus={() => prefetchRoute(activeItem.ctaTo)}
            >
              <span className="term-cmd-prompt" aria-hidden="true">$</span> {activeItem.cmd} <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="index-section section" aria-labelledby="explore-heading">
        <div className="explore-header">
          <h2 id="explore-heading">Explore <em>more.</em></h2>
          <p className="explore-subtitle">Jump straight to experience, builds, skills, or contact.</p>
        </div>
        <div className="explore-grid">
          {exploreCards.map((card) => (
            <Link
              to={card.to}
              className="explore-card"
              key={card.to}
              onPointerEnter={() => prefetchRoute(card.to)}
              onFocus={() => prefetchRoute(card.to)}
            >
              <div className="term-bar" aria-hidden="true">
                <span className="term-bar-left">
                  <span className="term-prompt-mark">❯</span>
                  <span className="term-path">{card.path}</span>
                </span>
                <span className="term-shell-tag">zsh</span>
              </div>
              <div className="explore-main">
                <div className="explore-cover" aria-hidden="true">
                  <ExploreAsciiCover variant={card.variant} />
                </div>
                <div className="explore-body">
                  <span className="term-cmd" aria-hidden="true">
                    <span className="term-cmd-prompt">$</span> {card.command}
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </div>
              </div>
              <div className="term-footer">
                <span className="explore-meta">
                  {card.live && <i className="explore-live-dot" aria-hidden="true" />}
                  {card.meta}
                </span>
                <span className="term-open" aria-hidden="true">
                  <span>open</span>
                  <Arrow />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="closing section">
        <div className="closing-layout">
          <div className="closing-copy">
            <p>CURRENTLY LOOKING FOR</p>
            <h2>
              CUSTOMER SERVICE,<br/>
              <em>SUPPORT</em> <span className="closing-conj">OR</span> <em className="closing-tech">JUNIOR TECH.</em>
            </h2>
            <Link className="button" to="/contact" onPointerEnter={() => prefetchRoute("/contact")} onFocus={() => prefetchRoute("/contact")}>Get in touch <Arrow/></Link>
          </div>
          <div className="closing-sig">
            <SignatureMark />
          </div>
        </div>
      </section>
    </div>
  );
}
