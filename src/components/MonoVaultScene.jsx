import AsciiScene from "./AsciiScene";
import createMonoVault from "./monoVault";

const createColorFor = ({ paper, slate, caramel, sand }) => {
  // 0: primary text, 1: muted label, 2: success tick, 3: active focus/accent,
  // 4: warm gold, 5: blush, 6: soft slate, 7: frame border, 8: backdrop dots, 9: ring fill
  const palette = [
    slate,
    `color-mix(in srgb, ${sand} 68%, ${paper})`,
    `color-mix(in srgb, ${caramel} 55%, #7ee787)`,
    caramel,
    `color-mix(in srgb, ${caramel} 82%, ${sand})`,
    `color-mix(in srgb, ${caramel} 88%, #d9a196)`,
    `color-mix(in srgb, ${slate} 75%, ${paper})`,
    `color-mix(in srgb, ${sand} 36%, ${paper})`,
    `color-mix(in srgb, ${sand} 22%, ${paper})`,
    `color-mix(in srgb, ${caramel} 65%, #3fb950)`,
  ];
  return (key) => palette[Number(key)] || slate;
};

/** Presents the MONO/VAULT studio sign-in flow in the Projects page style. */
export default function MonoVaultScene() {
  return (
    <AsciiScene
      className="mono-vault-canvas"
      columns={56}
      rows={26}
      cellWidth={10}
      cellHeight={14}
      frameInterval={1000 / 24}
      createScene={createMonoVault}
      createColorFor={createColorFor}
    />
  );
}
