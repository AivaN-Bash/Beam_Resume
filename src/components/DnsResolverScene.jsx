import { useCallback } from "react";
import AsciiGrid from "./AsciiGrid";
import AsciiScene from "./AsciiScene";
import useCompactViewport from "./useCompactViewport";

const DESKTOP_WIDTH = 96;
const MOBILE_WIDTH = 60;
const HEIGHT = 28;
const FRAME_INTERVAL = 1000 / 12;

const DESKTOP_NODES = [
  ["laptop", "stub client", 3, 11],
  ["resolver", "10.0.0.1", 23, 11],
  ["root", "a.root-servers", 50, 2],
  ["TLD .dev", "ns1.tld-dev", 74, 7],
  ["authoritative", "ns.example.dev", 74, 16],
];
const MOBILE_NODES = [
  ["laptop", "stub client", 1, 6],
  ["resolver", "10.0.0.1", 21, 8],
  ["root", "a.root-servers", 41, 3],
  ["TLD .dev", "ns1.tld-dev", 41, 8],
  ["authoritative", "ns.example.dev", 41, 13],
];
const SHORT_NODE_NAMES = ["laptop", "resolver", "root", "tld", "auth"];
const BOX_WIDTH = 18;
const BOX_HEIGHT = 4;
const HOPS = [
  [0, 1, "A? shop.example.dev", 0],
  [1, 2, "A? shop.example.dev", 0],
  [2, 1, "refer: .dev NS", 1],
  [1, 3, "A? shop.example.dev", 0],
  [3, 1, "refer: example.dev NS", 1],
  [1, 4, "A? shop.example.dev", 0],
  [4, 1, "A 203.0.113.42 ttl 300", 1],
  [1, 0, "A 203.0.113.42", 1],
];
const HOP_DURATION = 1.1;
const LOOP_DURATION = 0.6 + HOPS.length * HOP_DURATION + 3.2;
const RESPONSE_MS = [1, 18, 18, 22, 22, 31, 31, 1];

function createDnsFrame(compact) {
  const width = compact ? MOBILE_WIDTH : DESKTOP_WIDTH;
  const nodes = compact ? MOBILE_NODES : DESKTOP_NODES;
  const grid = new AsciiGrid(width, HEIGHT, "0");
  const center = (index) => [nodes[index][2] + BOX_WIDTH / 2, nodes[index][3] + BOX_HEIGHT / 2];
  const edge = (from, to) => {
    const [startX, startY] = center(from);
    const [endX, endY] = center(to);
    const leftToRight = endX > startX;
    return [
      leftToRight ? nodes[from][2] + BOX_WIDTH : nodes[from][2] - 1,
      startY,
      leftToRight ? nodes[to][2] - 1 : nodes[to][2] + BOX_WIDTH,
      endY,
    ];
  };

  function draw(time) {
    grid.clear();
    const localTime = time % LOOP_DURATION;
    const hopIndex = Math.floor((localTime - 0.6) / HOP_DURATION);
    const hopProgress = ((localTime - 0.6) % HOP_DURATION) / HOP_DURATION;
    const currentHop = hopIndex >= 0 && hopIndex < HOPS.length ? HOPS[hopIndex] : null;

    for (const [from, to] of [[0, 1], [1, 2], [1, 3], [1, 4]]) {
      const [x0, y0, x1, y1] = edge(from, to);
      const active = currentHop && ((currentHop[0] === from && currentHop[1] === to) || (currentHop[0] === to && currentHop[1] === from));
      grid.line(x0, y0, x1, y1, active ? "•" : "·", active ? "3" : "7");
    }

    nodes.forEach(([name, subtitle, x, y], index) => {
      const isActive = currentHop && (currentHop[0] === index || currentHop[1] === index);
      const isResolved = hopIndex >= HOPS.length && (index === 0 || index === 1);
      const borderColor = isActive ? (currentHop[3] ? "2" : "9") : isResolved ? "2" : "7";
      grid.box(x, y, BOX_WIDTH, BOX_HEIGHT, borderColor, "rounded");
      grid.text(x + 2, y + 1, name, isActive ? "0" : "3");
      grid.text(x + 2, y + 2, subtitle, "1");
    });

    if (currentHop) {
      const [x0, y0, x1, y1] = edge(currentHop[0], currentHop[1]);
      const progress = Math.min(1, hopProgress * 1.25);
      const packetX = x0 + (x1 - x0) * progress;
      const packetY = y0 + (y1 - y0) * progress;
      for (let step = 1; step <= 4; step += 1) {
        const trail = Math.max(0, progress - step * 0.05);
        grid.set(Math.round(x0 + (x1 - x0) * trail), Math.round(y0 + (y1 - y0) * trail), step < 2 ? "•" : "·", currentHop[3] ? "2" : "9");
      }
      grid.set(Math.round(packetX), Math.round(packetY), "●", currentHop[3] ? "2" : "9");
      const fromName = compact ? SHORT_NODE_NAMES[currentHop[0]] : nodes[currentHop[0]][0];
      const toName = compact ? SHORT_NODE_NAMES[currentHop[1]] : nodes[currentHop[1]][0];
      const label = (fromName + " → " + toName + ": " + currentHop[2]).slice(0, width - 4);
      grid.text(compact ? 1 : 2, 18, "▶ " + label, currentHop[3] ? "2" : "9");
    }

    grid.text(compact ? 1 : 2, 1, "query", "1");
    grid.text(compact ? 7 : 8, 1, "shop.example.dev", "0");
    grid.text(compact ? 25 : 25, 1, compact ? "A · IN" : "type A · class IN", "1");
    grid.text(compact ? 1 : 2, 2, "recursion desired · edns 1232", "7");
    if (hopIndex >= 6 || hopIndex < 0) {
      grid.text(
        compact ? 21 : 24,
        compact ? 13 : 16,
        hopIndex < 0 ? "cache: empty" : (compact ? "cache: ttl 300s" : "cache: stored 300s"),
        hopIndex < 0 ? "7" : "a",
      );
    }

    const logY = compact ? 20 : 21;
    grid.hline(0, width - 1, logY - 1, "─", "8");
    grid.text(1, logY, "$ dig shop.example.dev +trace", "0");
    const shown = HOPS.slice(0, Math.max(0, Math.min(HOPS.length, hopIndex + (hopProgress > 0.8 ? 1 : 0))));
    shown.slice(-4).forEach((hop, index) => {
      const y = logY + 1 + index;
      if (compact) {
        const pair = `${SHORT_NODE_NAMES[hop[0]]}→${SHORT_NODE_NAMES[hop[1]]}`;
        grid.text(1, y, pair.padEnd(16), "1");
        grid.text(18, y, hop[2].slice(0, 32), hop[3] ? "2" : "9");
        grid.text(width - 6, y, `${RESPONSE_MS[HOPS.indexOf(hop)]}ms`, "7");
      } else {
        grid.text(1, y, (nodes[hop[0]][0] + " → " + nodes[hop[1]][0]).padEnd(30), "1");
        grid.text(32, y, hop[2], hop[3] ? "2" : "9");
        grid.text(60, y, RESPONSE_MS[HOPS.indexOf(hop)] + " ms", "7");
      }
    });
    if (hopIndex >= HOPS.length) {
      if (compact) {
        grid.text(1, HEIGHT - 1, ";; ANSWER  203.0.113.42  (ttl 300)", "2");
        grid.text(width - 9, HEIGHT - 1, "143 msec", "1");
      } else {
        grid.text(1, HEIGHT - 1, ";; ANSWER  shop.example.dev.  300  IN  A  203.0.113.42", "2");
        grid.text(width - 26, HEIGHT - 1, "Query time: 143 msec", "1");
      }
    }
    return grid.frame();
  }

  draw.staticTime = LOOP_DURATION - 0.2;
  return draw;
}

const createColorFor = ({ slate, caramel, sand }) => {
  const palette = [slate, "#b5b2a8", caramel, sand, slate, caramel, sand, "#85807b", "#454147", "#d1a17e", "#9a7b66"];
  return (key) => palette[parseInt(key, 16)] || slate;
};

/** A compact query-flow diagram that stops when hidden or reduced motion is set. */
export default function DnsResolverScene() {
  const compact = useCompactViewport();
  const createScene = useCallback(() => createDnsFrame(compact), [compact]);
  return (
    <AsciiScene
      className="dns-resolver-canvas"
      columns={compact ? MOBILE_WIDTH : DESKTOP_WIDTH}
      rows={HEIGHT}
      cellWidth={compact ? 9 : 8}
      cellHeight={compact ? 13 : 12}
      frameInterval={FRAME_INTERVAL}
      font={compact ? '13px "DM Mono", monospace' : '12px "DM Mono", monospace'}
      createScene={createScene}
      createColorFor={createColorFor}
    />
  );
}
