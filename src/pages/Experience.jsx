import Page from "../components/Page";
import CodeEditorScene from "../components/CodeEditorScene";
import GoldenGateScene from "../components/GoldenGateScene";
import NeonCityScene from "../components/NeonCityScene";

function DateMark({ primary, secondary, italicPrimary = false, place }) {
  return (
    <div className="time">
      <div className="date-mark">
        <div className="date-mark-line">
          <span className={`date-mark-primary${italicPrimary ? " is-italic" : ""}`}>{primary}</span>
          {secondary && (
            <>
              <span className="date-mark-slash" aria-hidden="true">/</span>
              <span className="date-mark-secondary">{secondary}</span>
            </>
          )}
        </div>
        <span className="date-mark-rule" aria-hidden="true" />
        <span className="date-mark-place">{place}</span>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <Page title={<>Experience <em>in motion.</em></>} thaiTitle={<>ประสบการณ์ <span>การทำงาน</span></>} index="02">
      <div className="timeline">
        <div className="timeline-item timeline-item-education">
          <DateMark primary="2021" secondary="2023" place="ABAC · BANGNA" />
          <div className="timeline-entry-grid">
            <div className="timeline-entry-copy">
              <h2>Computer Science</h2>
              <p>Studied at Assumption University for three years. Coursework included programming fundamentals and problem solving.</p>
              <span className="tag">EDUCATION</span>
            </div>
            <figure className="timeline-illustration timeline-illustration-code">
              <div className="timeline-art-stage">
                <CodeEditorScene />
              </div>
              <figcaption><span>CODE STUDY / 01</span><span>RATE LIMITER / TYPESCRIPT</span></figcaption>
            </figure>
          </div>
        </div>

        <div className="timeline-item">
          <DateMark primary="Mar–Jun" secondary="2023" italicPrimary place="USA" />
          <div className="timeline-entry-grid">
            <div className="timeline-entry-copy">
              <h2>Dollywood Rental &amp; Retail</h2>
              <p>Helped guests rent scooters, explained how to use them safely, entered bookings, kept records, and prepared equipment for the next day.</p>
              <span className="tag">WORK &amp; TRAVEL</span>
            </div>
            <figure className="timeline-illustration timeline-illustration-landscape timeline-illustration-flipped">
              <div className="timeline-art-stage">
                <GoldenGateScene />
              </div>
              <figcaption><span>LANDSCAPE STUDY / 02</span><span>BRIDGE · FOG</span></figcaption>
            </figure>
          </div>
        </div>

        <div className="timeline-item">
          <DateMark primary="Part-Time" italicPrimary place="1 MONTH" />
          <div className="timeline-entry-grid">
            <div className="timeline-entry-copy">
              <h2>Family Restaurant</h2>
              <p>Worked as a waiter, taking orders and helping keep service moving during busy periods.</p>
              <span className="tag">HOSPITALITY</span>
            </div>
            <figure className="timeline-illustration timeline-illustration-landscape">
              <div className="timeline-art-stage">
                <NeonCityScene />
              </div>
              <figcaption><span>LANDSCAPE STUDY / 03</span><span>RAIN · NEON</span></figcaption>
            </figure>
          </div>
        </div>
      </div>

      <div className="callout">
        <span>THE TAKEAWAY</span>
        <strong>At Dollywood I handled rentals and bookings. I am looking for a role where I can keep working with people and build on my technical skills.</strong>
      </div>
    </Page>
  );
}
