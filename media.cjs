// One source of truth for portfolio assets. The website works without a server after this step.
const fs = require("node:fs");
const path = require("node:path");
const plan = require("./asset-plan.js");
function guideText({ name, files }) {
  const instructions = [
    name + " • Recommended exports in pixels (width × height)",
    "Export the interface without a browser toolbar or device frame.",
    "Use one file per name. Run npm run media in the project folder and refresh.",
  ];
  if (Object.values(files).some((f) => f.filename.endsWith(".mp4")))
    instructions.push("Record MP4 with H.264 at 30 fps. Make the action clear with sound off.");
  const shots = Object.values(files).map(
    ({ filename, size, subject, opening }) =>
      filename + "  •  " + size.join(" × ") + (opening ? "  •  Opening screen" : "") + "\n" + subject,
  );
  return instructions.join("\n") + "\n\n" + shots.join("\n\n") + "\n";
}
function sync(base = path.join(__dirname, "public")) {
  const files = {};
  for (const [project, spec] of Object.entries(plan)) {
    const dir = path.join(base, "media", project);
    fs.mkdirSync(dir, { recursive: true });
    const list = fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((f) => f.isFile())
      .map((f) => f.name);
    const guideFile = path.join(dir, "slots.txt");
    if (!fs.existsSync(guideFile)) fs.writeFileSync(guideFile, guideText(spec));
    for (const [key, file] of Object.entries(spec.files)) {
      const slug = path.parse(file.filename).name;
      const found = list.filter(
        (f) =>
          path.parse(f).name.toLowerCase() === slug &&
          /^\.(?:png|jpe?g|webp|avif|svg|mp4|webm)$/i.test(path.extname(f)),
      );
      if (found.length > 1) throw Error("Keep only one version of " + project + "/" + slug);
      if (found[0]) files[key] = "media/" + project + "/" + found[0];
    }
  }
  fs.writeFileSync(
    path.join(base, "media.js"),
    "const projectMedia = " + JSON.stringify(files, null, 2) + ";\n",
  );
  return files;
}
if (require.main === module)
  console.log("Portfolio media ready • " + Object.keys(sync()).length + " project files.");
module.exports = sync;
