import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Arrow from "../components/Arrow";
import ExploreAsciiCover from "../components/ExploreAsciiCover";
import HarbourSkylineScene from "../components/HarbourSkylineScene";
import SignatureMark from "../components/SignatureMark";
import ViaductTrainScene from "../components/ViaductTrainScene";
import WriteReveal from "../components/WriteReveal";
import useBilingualToggle from "../components/useBilingualToggle";
import useScrollParallax from "../components/useScrollParallax";
import useTimelineScroll from "../components/useTimelineScroll";
import { credentialMilestones, exploreCards, marqueeItems } from "../data/home";
import { prefetchRoute } from "../utils/routePrefetch";

export default function Home() {
  const heroRef = useRef(null);
  const [showThaiName, pauseHandlers] = useBilingualToggle();
  const [portraitFailed, setPortraitFailed] = useState(false);
  const {
    timelineRef,
    stepRefs,
    activeMilestone,
    selectMilestone,
    handleStepKeyDown,
  } = useTimelineScroll(credentialMilestones.length);
  const activeItem = credentialMilestones[activeMilestone] ?? credentialMilestones[0];
  const portraitSrc = `${import.meta.env.BASE_URL}images/phawat-cutout.png`;
  useScrollParallax(heroRef);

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
