import { useCallback } from "react";
import AsciiGrid from "./AsciiGrid";
import AsciiScene from "./AsciiScene";
import useCompactViewport from "./useCompactViewport";

const DESKTOP_WIDTH = 72;
const DESKTOP_HEIGHT = 24;
const MOBILE_WIDTH = 52;
const MOBILE_HEIGHT = 23;
const FRAME_INTERVAL = 1000 / 12;
const MESSAGES = [
  ["visitor", "What kind of roles are you open to?"],
  ["phawat", "Customer service, hospitality, support, or junior tech."],
  ["visitor", "Could you tell me about your experience?"],
  ["phawat", "Of course. I would be happy to talk."],
];

function wrap(text, width) {
  const lines = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > width && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function createChatFrame(compact) {
  const width = compact ? MOBILE_WIDTH : DESKTOP_WIDTH;
  const height = compact ? MOBILE_HEIGHT : DESKTOP_HEIGHT;
  const maxBubbleText = compact ? 36 : 49;
  const grid = new AsciiGrid(width, height, 0);
  let time = 0.55;
  const events = MESSAGES.map(([speaker, message]) => {
    const typeAt = time;
    const shownAt = typeAt + Math.min(1.25, 0.3 + message.length * 0.014);
    time = shownAt + 0.55;
    return { speaker, message, typeAt, shownAt };
  });
  const period = time + 2.1;

  function draw(seconds) {
    grid.clear();
    const localTime = seconds % period;
    grid.text(2, 1, "● OPEN TO WORK", 2);
    const headerRight = compact ? "QUICK INTRO" : "A QUICK INTRO";
    grid.text(width - headerRight.length - 2, 1, headerRight, 1);
    grid.hline(1, width - 2, 2, "─", 4);

    const visible = [];
    let typing = null;
    for (const event of events) {
      if (event.shownAt <= localTime) visible.push(event);
      else if (event.typeAt <= localTime) typing = event;
      else break;
    }

    let bottom = height - 6;
    const bubbles = typing ? [...visible, { speaker: typing.speaker, typing: true }] : visible;
    for (let index = bubbles.length - 1; index >= 0; index -= 1) {
      const bubble = bubbles[index];
      const lines = bubble.typing ? [""] : wrap(bubble.message, maxBubbleText);
      const bubbleWidth = bubble.typing ? 13 : Math.max(...lines.map((line) => line.length)) + 4;
      const bubbleHeight = lines.length + 2;
      const top = bottom - bubbleHeight + 1;
      if (top < 4) break;
      const isPhawat = bubble.speaker === "phawat";
      const x = isPhawat ? width - bubbleWidth - 2 : 2;
      const border = isPhawat ? 2 : 4;
      grid.box(x, top, bubbleWidth, bubbleHeight, border, "rounded");
      if (bubble.typing) {
        for (let dot = 0; dot < 3; dot += 1) {
          const phase = Math.sin(localTime * 7 - dot * 0.8);
          grid.set(x + 4 + dot * 2, top + 1, phase > 0.25 ? "●" : "·", phase > 0.25 ? 3 : 1);
        }
      } else {
        lines.forEach((line, row) => grid.text(x + 2, top + 1 + row, line, isPhawat ? 3 : 0));
      }
      bottom = top - 1;
    }

    grid.box(1, height - 4, width - 2, 3, 4, "rounded");
    grid.text(3, height - 3, compact ? "Send a message..." : "Send me a message...", 1);
    grid.text(width - 10, height - 3, "EMAIL ↗", 2);
    return grid.frame();
  }

  draw.staticTime = period - 0.2;
  return draw;
}

const createColorFor = ({ slate, caramel, sand }) => {
  const palette = [slate, "#a6a7a5", caramel, sand, "#454247"];
  return (color) => palette[Number(color)] || slate;
};

/** Draws a short portfolio introduction and pauses when hidden or motion-reduced. */
export default function ContactChatScene() {
  const compact = useCompactViewport();
  const createScene = useCallback(() => createChatFrame(compact), [compact]);
  const cellHeight = compact ? 14 : 13;
  return (
    <AsciiScene
      className="contact-chat-canvas"
      columns={compact ? MOBILE_WIDTH : DESKTOP_WIDTH}
      rows={compact ? MOBILE_HEIGHT : DESKTOP_HEIGHT}
      cellWidth={compact ? 10 : 9}
      cellHeight={cellHeight}
      frameInterval={FRAME_INTERVAL}
      font={`${cellHeight}px "DM Mono", monospace`}
      createScene={createScene}
      createColorFor={createColorFor}
    />
  );
}
