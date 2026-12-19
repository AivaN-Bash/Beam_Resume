import Page from "../components/Page";
import DnsResolverScene from "../components/DnsResolverScene";
import { skillGroups } from "../data/portfolio";

export default function Skills() {
  return (
    <Page title={<>Skills <span className="title-amp">&amp;</span> <em>toolkit.</em></>} thaiTitle={<>ทักษะ <span>และเครื่องมือ</span></>} index="04">
      <div className="skill-list">
        {skillGroups.map(([name, skills]) => (
          <section className="skill-row" key={name}>
            <h2>{name}</h2>
            <div>
              {skills.map((s) => <span className="skill-pill" key={s}>{s}</span>)}
            </div>
          </section>
        ))}
      </div>

      <figure className="dns-resolver-figure">
        <div className="scene-term-bar" aria-hidden="true">
          <span className="scene-term-left">
            <span className="scene-term-prompt">❯</span>
            <span>dig shop.example.dev +trace</span>
          </span>
          <span className="scene-term-shell">dns</span>
        </div>
        <div className="scene-term-body">
          <DnsResolverScene />
        </div>
        <figcaption><span>DNS QUERY / TRACE</span><span>CLIENT · AUTHORITATIVE</span></figcaption>
      </figure>

      <div className="skills-note">
        <strong>How I work</strong>
        <p>At Dollywood, I handled bookings and kept rental records. My Computer Science coursework helps me understand the systems behind that work.</p>
      </div>
    </Page>
  );
}
