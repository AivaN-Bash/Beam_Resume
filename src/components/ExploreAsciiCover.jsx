import AsciiGrid from "./AsciiGrid";
import AsciiScene from "./AsciiScene";

const WIDTH = 32;
const HEIGHT = 14;
const CELL_WIDTH = 12;
const CELL_HEIGHT = 17;
const FRAME_INTERVAL = 1000 / 12;

function createExperienceScene() {
  const grid = new AsciiGrid(WIDTH, HEIGHT, "0");
  const stars = [
    [2, 1, 0.2], [5, 0, 1.4], [13, 0, 2.6], [17, 1, 0.8],
    [20, 0, 3.1], [27, 1, 1.9], [30, 0, 2.2],
  ];
  const towers = [8, 23];

  function cableY(x) {
    if (x <= 8) return 2 + Math.pow((8 - x) / 8, 1.55) * 5.6;
    if (x >= 23) return 2 + Math.pow((x - 23) / 8, 1.55) * 5.6;
    const t = (x - 15.5) / 7.5;
    return 2 + (1 - t * t) * 5.1;
  }

  function draw(time) {
    grid.clear();

    stars.forEach(([x, y, phase]) => {
      const pulse = Math.sin(time * 1.9 + phase);
      grid.set(x, y, pulse > 0.55 ? "+" : "·", pulse > 0.55 ? "1" : "5");
    });

    for (let x = 0; x < WIDTH; x += 1) {
      const cy = Math.round(cableY(x));
      if (x !== 8 && x !== 23) {
        for (let y = cy + 1; y < 8; y += 1) {
          if (x % 2 === 0) grid.set(x, y, "│", "5");
        }
        const prev = cableY(Math.max(0, x - 1));
        const next = cableY(Math.min(WIDTH - 1, x + 1));
        const slope = next - prev;
        const glyph = slope > 0.45 ? "╲" : slope < -0.45 ? "╱" : "─";
        grid.set(x, cy, glyph, "2");
      }
    }

    const beaconBright = Math.sin(time * 3.2) > -0.1;
    towers.forEach((tx) => {
      grid.set(tx, 1, beaconBright ? "●" : "·", beaconBright ? "3" : "6");
      for (let y = 2; y <= 10; y += 1) {
        grid.set(tx, y, "┃", y <= 8 ? "2" : "6");
      }
      grid.text(tx - 1, 4, "━╋━", "2");
      grid.text(tx - 1, 6, "━╋━", "6");
    });

    grid.hline(0, WIDTH - 1, 8, "═", "4");
    const carRight = Math.floor((time * 5.2) % (WIDTH + 6)) - 3;
    const carLeft = WIDTH - 1 - Math.floor(((time * 4.0) + 12) % (WIDTH + 6)) + 3;
    grid.set(carRight - 1, 8, "─", "2");
    grid.set(carRight, 8, "►", "3");
    grid.set(carLeft + 1, 8, "─", "1");
    grid.set(carLeft, 8, "◄", "0");

    for (let x = 0; x < WIDTH; x += 1) {
      const wave = Math.sin(x * 0.42 - time * 1.1) + Math.cos(x * 0.25 + time * 0.65);
      if (wave > 0.72) grid.set(x, 9, "░", "7");
      else if (wave > 0.18) grid.set(x, 9, "·", "5");
      if (wave < -0.45) grid.set(x, 10, "░", "5");
    }

    for (let y = 11; y <= 13; y += 1) {
      for (let x = 0; x < WIDTH; x += 1) {
        const nearTower = Math.abs(x - 8) <= 1 || Math.abs(x - 23) <= 1;
        const ripple = Math.sin(x * 0.7 + time * (2.2 + (y - 11) * 0.4) + y * 1.7);
        if (nearTower && ripple > -0.25) {
          grid.set(x, y, ripple > 0.35 ? "═" : "─", ripple > 0.35 ? "2" : "6");
        } else if (ripple > 0.45) {
          grid.set(x, y, y === 11 ? "≈" : "~", "7");
        } else if (ripple < -0.65) {
          grid.set(x, y, "·", "5");
        }
      }
    }

    return grid.frame();
  }

  draw.staticTime = 2.4;
  return draw;
}

function createProjectsScene() {
  const grid = new AsciiGrid(WIDTH, HEIGHT, "0");
  const cmd = "ls -la ~/projects";
  const entries = [
    ["taeoh-studio/", "app", 0.95],
    ["mono-vault/", "app", 1.55],
    ["hall-of-fame/", "app", 2.15],
    ["hotel-kiosk/", "web", 2.75],
    ["simple-chess/", "jvm", 3.3],
  ];
  const period = 6.2;

  function draw(time) {
    grid.clear();
    const local = time % period;

    // Prompt command typing out cleanly (ANSI green prompt, white cmd)
    grid.text(1, 1, "❯", "1");
    const cmdChars = Math.min(cmd.length, Math.floor((local / 0.85) * cmd.length));
    grid.text(3, 1, cmd.slice(0, cmdChars), "0");
    if (local < 0.9 && Math.floor(local * 5) % 2 === 0) {
      grid.set(3 + cmdChars, 1, "_", "1");
    }

    grid.hline(1, WIDTH - 2, 2, "─", "5");

    // Project directory listing streaming in (ANSI cyan dirs, amber tags)
    let shownCount = 0;
    entries.forEach(([name, tag, at], idx) => {
      if (local < at) return;
      shownCount += 1;
      const y = 4 + idx;
      const fresh = local - at < 0.45;
      grid.text(1, y, "drwx", "5");
      grid.text(7, y, name, fresh ? "0" : "6");
      grid.text(23, y, `[${tag}]`, fresh ? "3" : "2");
    });

    // Live build progress & summary footer
    const progress = Math.min(1, shownCount / entries.length);
    const barWidth = 18;
    const filled = Math.round(progress * barWidth);
    grid.text(1, 10, "[", "5");
    for (let i = 0; i < barWidth; i += 1) {
      grid.set(2 + i, 10, i < filled ? "=" : "·", i < filled ? "1" : "5");
    }
    grid.text(2 + barWidth, 10, "]", "5");
    grid.text(23, 10, `${shownCount}/${entries.length} ok`, progress >= 1 ? "1" : "4");

    // Idle ready prompt at bottom
    grid.text(1, 12, "❯", "1");
    if (progress >= 1) {
      grid.text(3, 12, "8 builds ready", "0");
      if (Math.floor(local * 2.6) % 2 === 0) grid.set(18, 12, "_", "1");
    } else {
      const spin = ["|", "/", "-", "\\"][Math.floor(local * 8) % 4];
      grid.text(3, 12, `scanning ${spin}`, "4");
    }

    return grid.frame();
  }

  draw.staticTime = 4.6;
  return draw;
}

function createSkillsScene() {
  const grid = new AsciiGrid(WIDTH, HEIGHT, "0");
  const nodes = [
    { label: "JAVA", x: 1, y: 1, w: 8, h: 3, anchor: [8, 2] },
    { label: "REACT", x: 22, y: 1, w: 9, h: 3, anchor: [22, 2] },
    { label: "SQL", x: 1, y: 10, w: 8, h: 3, anchor: [8, 11] },
    { label: "EN·TH", x: 22, y: 10, w: 9, h: 3, anchor: [22, 11] },
  ];
  const hub = { x: 11, y: 5, w: 10, h: 4 };
  const hopDuration = 1.15;
  const period = nodes.length * hopDuration;

  function draw(time) {
    grid.clear();
    const local = time % period;
    const activeIdx = Math.floor(local / hopDuration);
    const hopT = (local % hopDuration) / hopDuration;

    nodes.forEach((node, idx) => {
      const isActive = idx === activeIdx;
      const hx = node.x < hub.x ? hub.x : hub.x + hub.w - 1;
      const hy = node.y < hub.y ? hub.y + 1 : hub.y + hub.h - 2;
      grid.line(node.anchor[0], node.anchor[1], hx, hy, isActive ? "•" : "·", isActive ? "6" : "5");

      if (isActive) {
        const px = node.anchor[0] + (hx - node.anchor[0]) * hopT;
        const py = node.anchor[1] + (hy - node.anchor[1]) * hopT;
        const trailT = Math.max(0, hopT - 0.18);
        grid.set(
          node.anchor[0] + (hx - node.anchor[0]) * trailT,
          node.anchor[1] + (hy - node.anchor[1]) * trailT,
          "•",
          "2",
        );
        grid.set(px, py, "●", "3");
      }
    });

    nodes.forEach((node, idx) => {
      const arrived = idx === activeIdx && hopT > 0.72;
      const active = idx === activeIdx;
      grid.box(node.x, node.y, node.w, node.h, arrived ? "1" : active ? "6" : "5", "rounded");
      const textX = node.x + Math.floor((node.w - node.label.length) / 2);
      grid.text(textX, node.y + 1, node.label, active ? "0" : "6");
    });

    const hubPulse = hopT > 0.78;
    grid.box(hub.x, hub.y, hub.w, hub.h, hubPulse ? "1" : "2", "rounded");
    grid.text(hub.x + 2, hub.y + 1, "SKILLS", "0");
    grid.text(hub.x + 2, hub.y + 2, hubPulse ? "● SYNC" : "· CORE", hubPulse ? "1" : "4");

    return grid.frame();
  }

  draw.staticTime = 1.95;
  return draw;
}

function createContactScene() {
  const grid = new AsciiGrid(WIDTH, HEIGHT, "0");
  const period = 5.6;

  function draw(time) {
    grid.clear();
    const local = time % period;
    const pulse = Math.sin(time * 3.2) > 0;

    grid.set(1, 1, "●", pulse ? "1" : "4");
    grid.text(3, 1, "STATUS: OPEN", "1");
    grid.text(25, 1, "BKK/TH", "6");
    grid.hline(1, WIDTH - 2, 2, "─", "5");

    if (local >= 0.25) {
      grid.box(1, 3, 21, 3, "5", "rounded");
      if (local < 0.95) {
        for (let i = 0; i < 3; i += 1) {
          const on = Math.floor(local * 6) % 3 === i;
          grid.set(4 + i * 2, 4, on ? "●" : "·", on ? "6" : "5");
        }
      } else {
        grid.text(3, 4, "Role available?", "0");
      }
    }

    if (local >= 1.55) {
      grid.box(9, 7, 22, 3, "1", "rounded");
      if (local < 2.35) {
        for (let i = 0; i < 3; i += 1) {
          const on = Math.floor(local * 6) % 3 === i;
          grid.set(12 + i * 2, 8, on ? "●" : "·", on ? "1" : "5");
        }
      } else {
        grid.text(11, 8, "Yes, let’s talk ↗", "0");
      }
    }

    grid.hline(1, WIDTH - 2, 11, "─", "5");
    grid.text(1, 12, "❯", "1");
    grid.text(3, 12, "mail phawat", "6");
    if (Math.floor(local * 2.6) % 2 === 0) grid.set(15, 12, "_", "1");
    grid.text(24, 12, "REPLY", "2");

    return grid.frame();
  }

  draw.staticTime = 3.4;
  return draw;
}

const SCENES = {
  experience: createExperienceScene,
  projects: createProjectsScene,
  skills: createSkillsScene,
  contact: createContactScene,
};

const createColorFor = () => {
  // Authentic matte terminal ANSI palette (zero neon blur, high legibility on #111215):
  // 0: crisp white, 1: ANSI green, 2: ANSI warm amber, 3: bright gold,
  // 4: muted slate gray, 5: dim chrome, 6: ANSI cyan, 7: cool steel
  const palette = [
    "#e4e7ec",
    "#7ec699",
    "#d9a066",
    "#f0c987",
    "#9ba1ad",
    "#525763",
    "#73c0d8",
    "#6b7b8f",
  ];
  return (key) => palette[Number(key)] || "#e4e7ec";
};

/** Compact animated ASCII viewport rendered inside each Home terminal card. */
export default function ExploreAsciiCover({ variant }) {
  const createScene = SCENES[variant] || createProjectsScene;
  return (
    <AsciiScene
      className="explore-ascii-canvas"
      columns={WIDTH}
      rows={HEIGHT}
      cellWidth={CELL_WIDTH}
      cellHeight={CELL_HEIGHT}
      frameInterval={FRAME_INTERVAL}
      font='13.5px "DM Mono", monospace'
      createScene={createScene}
      createColorFor={createColorFor}
    />
  );
}
