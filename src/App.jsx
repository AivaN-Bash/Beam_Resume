import { lazy, Suspense } from "react";
import { Link, Route, Routes } from "react-router-dom";
import Arrow from "./components/Arrow";
import CutInLoader from "./components/CutInLoader";
import SiteLayout from "./components/SiteLayout";
import { prefetchRoute, routeLoaders } from "./utils/routePrefetch";

const About = lazy(routeLoaders["/about"]);
const Contact = lazy(routeLoaders["/contact"]);
const Experience = lazy(routeLoaders["/experience"]);
const Home = lazy(routeLoaders["/"]);
const Projects = lazy(routeLoaders["/projects"]);
const Skills = lazy(routeLoaders["/skills"]);

function NotFound() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <p className="eyebrow">404 / PAGE NOT FOUND</p>
      <h1 id="not-found-title">This page isn’t here.</h1>
      <div className="not-found-actions">
        <Link className="text-link" to="/" onPointerEnter={() => prefetchRoute("/")} onFocus={() => prefetchRoute("/")}>Home <Arrow /></Link>
        <Link className="text-link" to="/projects" onPointerEnter={() => prefetchRoute("/projects")} onFocus={() => prefetchRoute("/projects")}>Projects <Arrow /></Link>
        <Link className="text-link" to="/contact" onPointerEnter={() => prefetchRoute("/contact")} onFocus={() => prefetchRoute("/contact")}>Contact <Arrow /></Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <CutInLoader />
      <SiteLayout>
        <Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </SiteLayout>
    </>
  );
}
