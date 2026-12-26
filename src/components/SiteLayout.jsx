import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Arrow from "./Arrow";
import BackToTop from "./BackToTop";
import PuppyMascot from "./PuppyMascot";
import useScrollReveal from "./useScrollReveal";
import { contactInfo, nav, pageMetadata } from "../data/portfolio";
import { prefetchRoute } from "../utils/routePrefetch";

export default function SiteLayout({ children }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [navState, setNavState] = useState({ path: location.pathname, count: 0 });
  if (navState.path !== location.pathname) {
    setNavState({ path: location.pathname, count: navState.count + 1 });
  }
  const navCount = navState.path !== location.pathname ? navState.count + 1 : navState.count;
  const menuButtonRef = useRef(null);
  const headerRef = useRef(null);
  const mainRef = useRef(null);
  const hasNavigatedRef = useRef(false);

  useScrollReveal(mainRef, location.pathname);

  useEffect(() => {
    if (!hasNavigatedRef.current) {
      hasNavigatedRef.current = true;
      return;
    }
    window.scrollTo(0, 0);
    setMenuOpen(false);
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }, [location.pathname]);

  useEffect(() => {
    const metadata = pageMetadata[location.pathname] ?? {
      title: "Page not found — Phawat Tanajiranon",
      description: "The requested portfolio page could not be found.",
    };
    const currentUrl = new URL(window.location.href);
    currentUrl.search = "";
    currentUrl.hash = "";

    document.title = metadata.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", metadata.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", metadata.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", metadata.description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", currentUrl.href);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", metadata.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", metadata.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", currentUrl.href);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    function handlePointerDown(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  function handleHeaderBlur(event) {
    if (menuOpen && event.relatedTarget && headerRef.current && !headerRef.current.contains(event.relatedTarget)) {
      setMenuOpen(false);
    }
  }

  return (
    <div className="site-shell">
      {navCount > 0 && (
        <div key={navCount} className="route-slash-curtain" aria-hidden="true">
          <span className="route-slash-blade" />
          <span className="route-slash-accent" />
        </div>
      )}
      <BackToTop />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="nav" ref={headerRef} onBlur={handleHeaderBlur}>
        <Link className="brand" to="/" onPointerEnter={() => prefetchRoute("/")} onFocus={() => prefetchRoute("/")}>
          <span className="brand-mark" aria-hidden="true">
            <img src={`${import.meta.env.BASE_URL}pt-logo.svg`} alt="" width="36" height="36" />
          </span>
          <strong>PHAWAT<br/>TANAJIRANON</strong>
          <PuppyMascot />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end
              data-label={label}
              className={({ isActive }) => isActive ? "active" : ""}
              onPointerEnter={() => prefetchRoute(path)}
              onFocus={() => prefetchRoute(path)}
            >
              <span className="nav-link-label">{label}</span>
            </NavLink>
          ))}
        </nav>
        <button
          ref={menuButtonRef}
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <Link
          className="nav-cta"
          to="/contact"
          aria-current={location.pathname === "/contact" ? "page" : undefined}
          onPointerEnter={() => prefetchRoute("/contact")}
          onFocus={() => prefetchRoute("/contact")}
        >
          <span className="nav-cta-label">Let’s talk</span>
          <svg className="nav-cta-orbit" viewBox="0 0 120 46" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="nav-cta-orbit-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop className="nav-cta-orbit-stop-caramel" offset="0%" />
                <stop className="nav-cta-orbit-stop-sand" offset="52%" />
                <stop className="nav-cta-orbit-stop-copper" offset="100%" />
              </linearGradient>
            </defs>
            <rect className="nav-cta-orbit-track" x="1" y="1" width="118" height="44" rx="22" pathLength="100" />
            <rect className="nav-cta-orbit-light" x="1" y="1" width="118" height="44" rx="22" pathLength="100" />
          </svg>
          <Arrow />
        </Link>
        <nav id="mobile-navigation" className={`mobile-nav${menuOpen ? " is-open" : ""}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}>
          {nav.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end
              className={({ isActive }) => isActive ? "active" : ""}
              tabIndex={menuOpen ? 0 : -1}
              onPointerEnter={() => prefetchRoute(path)}
              onFocus={() => prefetchRoute(path)}
            >
              <span className="mobile-nav-label">{label}</span><Arrow />
            </NavLink>
          ))}
        </nav>
      </header>
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <div key={location.pathname} className={navCount > 0 ? "route-stage route-stage-enter" : "route-stage"}>
          {children}
        </div>
      </main>
      <footer className="footer">
        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Phawat Tanajiranon</span>
          <span className="footer-sep" aria-hidden="true">·</span>
          <span>Customer service · Computer Science · Thailand</span>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/projects" onPointerEnter={() => prefetchRoute("/projects")} onFocus={() => prefetchRoute("/projects")}>Projects</Link>
          <Link to="/skills" onPointerEnter={() => prefetchRoute("/skills")} onFocus={() => prefetchRoute("/skills")}>Skills</Link>
          <Link to="/contact" onPointerEnter={() => prefetchRoute("/contact")} onFocus={() => prefetchRoute("/contact")}>Contact</Link>
          <a href={contactInfo.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
        </nav>
      </footer>
    </div>
  );
}
