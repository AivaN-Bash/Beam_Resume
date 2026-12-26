import { useState } from "react";
import Arrow from "../components/Arrow";
import CalculatorAppScene from "../components/CalculatorAppScene";
import ChessReplayScene from "../components/ChessReplayScene";
import HallOfFameScene from "../components/HallOfFameScene";
import HotelCheckinScene from "../components/HotelCheckinScene";
import MonoVaultScene from "../components/MonoVaultScene";
import Page from "../components/Page";
import PortfolioMarqueeScene from "../components/PortfolioMarqueeScene";
import TaeohStudioScene from "../components/TaeohStudioScene";
import ValAnalystScene from "../components/ValAnalystScene";
import { contactInfo, projects } from "../data/portfolio";

const PROJECT_ART = {
  "TAeOH テオ — VTuber Platform": { Scene: TaeohStudioScene, caption: "TAEOH STUDIO / LIVE CMS", detail: "SONGS / MERCH / SCHEDULE" },
  "MONO/VAULT — Editorial Marketplace": { Scene: MonoVaultScene, caption: "MONO/VAULT / STUDIO AUTH", detail: "SHOP / COLOR API / ADMIN" },
  "Hall of Fame": { Scene: HallOfFameScene, caption: "PERSONAL MEDIA ARCHIVE", detail: "SERIES / FILM / GAME / MUSIC" },
  "Hotel Self Check-in": { Scene: HotelCheckinScene, caption: "BILINGUAL HOTEL KIOSK", detail: "CHECK-IN / CHECK-OUT" },
  "Watt Wise": { Scene: CalculatorAppScene, caption: "BILL ESTIMATE / THB", detail: "KEYPAD / MOCKUP" },
  "Simple Chess": { Scene: ChessReplayScene, caption: "JAVA + REACT", detail: "DESKTOP / WEB" },
  "Val Analyst": { Scene: ValAnalystScene, caption: "30 QUESTIONS / 7 DIMENSIONS", detail: "EVIDENCE / LOCAL ONLY" },
  "This Portfolio": { Scene: PortfolioMarqueeScene, caption: "REACT + VITE", detail: "PERSONAL PORTFOLIO" },
};

const FILTER_OPTIONS = [
  { id: "all", label: "All" },
  { id: "full-stack", label: "Full-Stack" },
  { id: "web-apps", label: "Web Apps" },
  { id: "other", label: "Other" },
];

function getProjectCategory(tag) {
  if (tag === "LIVE FULL-STACK APP") return "full-stack";
  if (tag === "LIVE WEB APP") return "web-apps";
  return "other";
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [hasFiltered, setHasFiltered] = useState(false);
  const filteredProjects = activeFilter === "all"
    ? projects
    : projects.filter((p) => getProjectCategory(p.tag) === activeFilter);

  const handleSelectFilter = (filterId) => {
    if (filterId === activeFilter) return;
    setHasFiltered(true);
    setActiveFilter(filterId);
  };

  return (
    <Page title={<>Things I’ve <em>built.</em></>} thaiTitle={<>สิ่งที่ฉัน <span>สร้างเอง</span></>} index="03">
      <div className="projects-filter-bar">
        <div className="projects-filter-group" role="group" aria-label="Filter projects">
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                className={`projects-filter-btn${isActive ? " is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() => handleSelectFilter(option.id)}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <span className="projects-filter-count" aria-live="polite">
          {filteredProjects.length} / {projects.length} builds
        </span>
      </div>
      <div className="timeline">
        {filteredProjects.map((p) => {
          const art = PROJECT_ART[p.title];
          const Scene = art?.Scene;
          const isLive = p.tag.includes("LIVE");
          return (
            <div
              className={hasFiltered ? "timeline-item timeline-item-reveal" : "timeline-item"}
              key={hasFiltered ? `${activeFilter}-${p.title}` : p.title}
            >
              <div className={Scene ? "project-content project-content-featured" : "project-content"}>
                <div className="project-copy">
                  <div className="project-tag-badge">
                    {isLive && <i className="project-live-dot" aria-hidden="true" />}
                    <span>{p.tag}</span>
                  </div>
                  <h2>{p.title}</h2>
                  <p>{p.desc}</p>
                  {(p.demoUrl || p.url) && (
                    <div className="project-links">
                      {p.demoUrl && (
                        <a className="text-link project-demo-link" href={p.demoUrl} target="_blank" rel="noopener noreferrer">
                          {p.demoAction || "View website"} <Arrow />
                        </a>
                      )}
                      {p.url && (
                        <a className="text-link project-demo-link" href={p.url} target="_blank" rel="noopener noreferrer">
                          {p.action} <Arrow />
                        </a>
                      )}
                    </div>
                  )}
                  <div className="tag-row">
                    {p.stack.map((s) => <span className="skill-pill" key={s}>{s}</span>)}
                  </div>
                </div>
                {Scene && (
                  <figure className="project-art-figure">
                    <div className="project-art-stage">
                      <Scene />
                    </div>
                    <figcaption><span>{art.caption}</span><span>{art.detail}</span></figcaption>
                  </figure>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="callout">
        <span>ON GITHUB</span>
        <strong>I put the source code for this site and my other projects on GitHub.</strong>
      </div>
      <div className="projects-cta">
        <a className="text-link" href={contactInfo.githubUrl} target="_blank" rel="noopener noreferrer">
          View GitHub profile <Arrow />
        </a>
      </div>
    </Page>
  );
}
