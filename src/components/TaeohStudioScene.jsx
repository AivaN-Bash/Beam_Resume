import AsciiScene from "./AsciiScene";
import createTaeohStudio from "./taeohStudio";

const createColorFor = ({ paper, slate, caramel, sand }) => {
  // 0: primary text, 1: muted label, 2: valid/ok, 3: active focus,
  // 4: warning, 5: error accent, 6: lavender accent, 7: dim frame, 8: idle border
  const palette = [
    slate,
    `color-mix(in srgb, ${sand} 68%, ${paper})`,
    `color-mix(in srgb, ${caramel} 62%, ${slate})`,
    caramel,
    `color-mix(in srgb, ${caramel} 82%, ${sand})`,
    `color-mix(in srgb, ${caramel} 92%, #ff6b6b)`,
    `color-mix(in srgb, ${caramel} 55%, #a288c7)`,
    `color-mix(in srgb, ${sand} 36%, ${paper})`,
    `color-mix(in srgb, ${sand} 26%, ${paper})`,
  ];
  return (key) => palette[Number(key)] || slate;
};

/** Presents the TAeOH Studio live validation workflow in the Projects page style. */
export default function TaeohStudioScene() {
  return (
    <AsciiScene
      className="taeoh-studio-canvas"
      columns={70}
      rows={27}
      cellWidth={10}
      cellHeight={14}
      createScene={createTaeohStudio}
      createColorFor={createColorFor}
    />
  );
}
