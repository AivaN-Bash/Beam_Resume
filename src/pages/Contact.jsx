import { useEffect, useRef, useState } from "react";
import Arrow from "../components/Arrow";
import ContactChatScene from "../components/ContactChatScene";
import Page from "../components/Page";
import { contactInfo } from "../data/portfolio";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(0);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contactInfo.email}`;
    }
  }

  return (
    <Page title={<>Let’s make <em>contact.</em></>} thaiTitle={<>ติดต่อ <span>ฉัน</span></>} index="05">
      <section className="contact-intro">
        <p className="large-copy">I am looking for work in customer service, hospitality, support, or junior tech. I have U.S. work experience, a TOEIC score of 810, and three years of Computer Science study at ABAC.</p>
        <div className="contact-actions">
          <a className="button" href={`mailto:${contactInfo.email}`}>Email me <Arrow /></a>
          <a className="text-link" href={contactInfo.phoneHref}>{contactInfo.phoneDisplay} <Arrow /></a>
        </div>
      </section>

      <section className="contact-showcase">
        <figure className="contact-chat-figure" aria-label="An animated example conversation about work opportunities">
          <div className="scene-term-bar" aria-hidden="true">
            <span className="scene-term-left">
              <span className="scene-term-prompt">●</span>
              <span>direct-chat · phawat</span>
            </span>
            <span className="scene-term-shell">live</span>
          </div>
          <div className="scene-term-body">
            <ContactChatScene />
          </div>
          <figcaption><span>A QUICK INTRO</span><span>OPEN TO A CONVERSATION</span></figcaption>
        </figure>

        <div className="contact-side">
          <dl className="contact-details">
            <div className="contact-detail-row">
              <dt>EMAIL</dt>
              <dd className="contact-copy-row">
                <span>{contactInfo.email}</span>
                <button
                  type="button"
                  className={`copy-chip${copied ? " is-copied" : ""}`}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? "COPIED ✓" : "COPY"}
                </button>
                <span className="sr-only" role="status" aria-live="polite">
                  {copied ? "Email address copied to clipboard." : ""}
                </span>
              </dd>
            </div>
            <div className="contact-detail-row">
              <dt>LOCATION</dt>
              <dd>{contactInfo.location}</dd>
            </div>
            <div className="contact-detail-row">
              <dt>OPEN TO</dt>
              <dd>{contactInfo.openTo}</dd>
            </div>
          </dl>
          <p className="placeholder-note">Have a role in mind? Send me a message. I am happy to tell you more about my experience.</p>
        </div>
      </section>
    </Page>
  );
}
