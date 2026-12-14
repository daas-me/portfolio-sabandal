// Render the same vector monogram for the header, app install and browser tabs.
const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

const site = path.join(__dirname, "public");
const kit = path.join(__dirname, "tmp", "ds-kit");
const mark = fs.readFileSync(path.join(site, "icon.svg"), "utf8");
const glass = fs.readFileSync(path.join(__dirname, "brand", "glass.svg"), "utf8");

function square(width) {
  const height = (width * 42) / 80;
  const logo = mark.replace(
    'width="800" height="420"',
    `x="${(1024 - width) / 2}" y="${(1024 - height) / 2}" width="${width}" height="${height}"`,
  );
  return glass.replace("</svg>", logo + "</svg>");
}

function png(svg, size, target, transparent = false) {
  const image = sharp(Buffer.from(svg), { density: 216 }).resize(size);
  if (!transparent) image.removeAlpha();
  return image.png({ compressionLevel: 9 }).toFile(target);
}

async function generate() {
  fs.mkdirSync(kit, { recursive: true });
  fs.mkdirSync(path.join(site, "icons"), { recursive: true });
  const app = square(800);
  // Leave the corners square. Each platform applies its own mask.
  for (const [file, size, source] of [
    ["apple-touch-icon.png", 180, app],
    ["icons/ds-192.png", 192, app],
    ["icons/ds-512.png", 512, app],
    ["icons/ds-maskable-512.png", 512, square(736)],
    ["icons/favicon-32.png", 32, square(920)],
  ]) {
    await png(source, size, path.join(site, file));
  }
  // Reusable artwork stays outside the deployed site.
  fs.writeFileSync(path.join(kit, "DS-App.svg"), app);
  await png(app, 1024, path.join(kit, "DS-App.png"));
  for (const [name, fill] of [
    ["Silver", "url(#silver)"],
    ["White", "#ffffff"],
    ["Ink", "#04050b"],
  ]) {
    const svg = mark.replace("url(#silver)", fill);
    fs.writeFileSync(path.join(kit, `DS-${name}.svg`), svg);
    await png(svg, 2400, path.join(kit, `DS-${name}.png`), true);
  }
}
generate().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
