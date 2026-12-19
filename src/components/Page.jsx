import { useMemo } from "react";
import BilingualTitle from "./BilingualTitle";
import WriteReveal from "./WriteReveal";

const PAGE_PATHS = {
  "01": "~/about",
  "02": "~/experience",
  "03": "~/projects",
  "04": "~/skills",
  "05": "~/contact",
};

/** Shared inner-page shell with inline shell prompt and English/Thai switch. */
export default function Page({ title, thaiTitle, index, path, children }) {
  const displayPath = path || PAGE_PATHS[index] || "~";
  const promptSegments = useMemo(() => [
    { text: "cd ", className: "page-term-cmd" },
    { text: displayPath, className: "page-term-path" },
  ], [displayPath]);

  return (
    <div className={`page inner-page page-${index}`}>
      <section className="page-heading">
        <div className="page-term-bar" aria-hidden="true">
          <span className="page-term-prompt">❯</span>
          <WriteReveal segments={promptSegments} holdMs={7000} variant="terminal" />
        </div>
        <div className="page-term-body">
          <BilingualTitle english={title} thai={thaiTitle} />
        </div>
      </section>
      {children}
    </div>
  );
}
