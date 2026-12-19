import AsciiGrid from "./AsciiGrid";

/*
 * TAeOH Studio — animated form-validation ASCII scene adapted for the
 * TAeOH VTuber Music & Merch Platform.
 * A track publish form is submitted half-filled, validation errors drop in
 * under each bad field with a shake, then each field is corrected one by one
 * until it publishes cleanly to Neon PostgreSQL.
 */
const FIELDS = [
  ["Track title", "Starlight Acoustic", null, null],
  ["YouTube ID", "yt/bad-link", "Enter a valid YouTube ID", "V5v2nQ9xR1k"],
  ["Display slot", "", "Choose a display section", "Home + Songs"],
  ["Track order", "0", "Order must be #1 or higher", "#1 · Featured"],
];

const SUBMIT1 = 1.2;
const FIX0 = 3.2;
const FIXD = 1.9;
const PERIOD = 14.5;

export default function createTaeohStudio(cols = 70, rows = 27) {
  const g = new AsciiGrid(cols, rows, "0");

  return (t) => {
    g.clear();
    const lt = t % PERIOD;
    const shake =
      lt >= SUBMIT1 && lt < SUBMIT1 + 0.4
        ? Math.round(Math.sin(lt * 50) * 1.5)
        : 0;

    g.box(0, 0, cols, rows, "7", "rounded");
    g.text(2, 0, " TAeOH Studio · Publish Track ", "0");

    let fixI = 0;
    let errors = 0;
    const submit2 = FIX0 + 3 * FIXD + 0.4;

    FIELDS.forEach(([label, v1, err, v2], i) => {
      const y = 2 + i * 5;
      let val = v1;
      let state = "idle";
      let focus = false;

      if (err) {
        const fi = fixI++;
        const a = FIX0 + fi * FIXD;
        if (lt >= SUBMIT1) state = "err";
        if (lt >= a) {
          focus = lt < a + FIXD - 0.2;
          const target = v2;
          let pre = 0;
          while (pre < v1.length && v1[pre] === target[pre]) pre += 1;
          const er = v1.length - pre;
          const steps = Math.floor((lt - a) / 0.06);
          if (steps < er) {
            val = v1.slice(0, v1.length - steps);
          } else {
            val = target.slice(0, Math.min(target.length, pre + steps - er));
          }
          if (val === target) state = "ok";
        }
      } else if (lt >= SUBMIT1) {
        state = "ok";
      }

      if (state === "err") errors += 1;

      const bc =
        state === "err"
          ? "5"
          : focus
            ? "3"
            : state === "ok"
              ? "2"
              : "8";

      const padX = 4;
      const fieldW = cols - padX * 2;
      const x = padX + (state === "err" ? shake : 0);
      g.text(x, y, label, state === "err" ? "5" : "1");
      if (i === 0 || i === 1) g.text(x + label.length + 1, y, "*", "5");

      g.box(x, y + 1, fieldW, 3, bc, focus ? "ascii" : "rounded");

      if (i === 2) {
        g.text(x + 2, y + 2, val || "Select section...", val ? "0" : "7");
        g.text(x + fieldW - 4, y + 2, "▼", "1");
      } else {
        g.text(x + 2, y + 2, val, "0");
      }

      if (focus && Math.floor(lt * 4) % 2 === 0 && i !== 2) {
        g.set(x + 2 + val.length, y + 2, "_", "3");
      }
      if (state === "ok") g.text(x + fieldW - 3, y + 2, "✓", "2");
      if (state === "err") {
        g.text(x + fieldW - 3, y + 2, "!", "5");
        g.text(x + 2, y + 4, "✗ " + err, "5");
      }
    });

    const done = lt >= submit2;
    g.box(
      4,
      22,
      18,
      3,
      done ? "2" : "3",
      lt >= submit2 && lt < submit2 + 0.3 ? "ascii" : "rounded"
    );
    g.text(7, 23, done ? "✓ Live" : "Publish", done ? "2" : "0");

    if (lt >= SUBMIT1 && !done) {
      const msg = errors
        ? `${errors} field${errors > 1 ? "s" : ""} need attention`
        : "Validated · ready to publish";
      g.text(25, 23, (errors ? "▲ " : "✓ ") + msg, errors ? "4" : "2");
    }
    if (done) {
      g.text(25, 23, "Synced to Neon Postgres & Vercel.", "1");
    }

    g.text(4, rows - 2, "* required · JWT protected", "7");
    return g.frame();
  };
}
