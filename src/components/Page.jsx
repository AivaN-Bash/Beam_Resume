import BilingualTitle from "./BilingualTitle";

const PAGE_PATHS = {
  "01": "~/about",
  "02": "~/experience",
  "03": "~/projects",
  "04": "~/skills",
  "05": "~/contact",
};

/** Shared inner-page shell with matte terminal header frame and English/Thai switch. */
export default function Page({ title, thaiTitle, index, path, children }) {
  const displayPath = path || PAGE_PATHS[index] || "~";

  return (
    <div className={`page inner-page page-${index}`}>
      <section className="page-heading">
        <div className="page-term-bar" aria-hidden="true">
          <span className="page-term-prompt">❯</span>
          <span className="page-term-cmd">cd</span>
          <span className="page-term-path">{displayPath}</span>
        </div>
        <div className="page-term-body">
          <BilingualTitle english={title} thai={thaiTitle} />
        </div>
      </section>
      {children}
    </div>
  );
}
