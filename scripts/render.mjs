import { agentInks } from "../lib/agentColors.mjs";
import { agentField } from "../lib/agents.mjs";
import { field } from "../lib/field.mjs";
import sharp from "sharp";
async function poster(index, feature = false) {
  const width = 1400,
    height = 1240,
    pixels = new Uint8Array(width * height),
    p = feature || index < 3 ? field(index) : agentField(index - 3);
  for (let i = 0; i < p.length; i += 5) {
    const x = width / 2 + p[i] * 640,
      y = height / 2 + p[i + 1] * 640,
      r = p[i + 4] * 1.2;
    for (let j = Math.floor(y - r); j <= y + r; j++)
      for (let k = Math.floor(x - r); k <= x + r; k++) {
        let d = Math.hypot(k - x, j - y),
          offset = j * width + k;
        if (d < r + 0.35 && k >= 0 && k < width)
          pixels[offset] +=
            Math.min(1, r + 0.35 - d) * p[i + 3] * (255 - pixels[offset]);
      }
  }
  const file = feature
    ? "public/portraits/feature-" + index + ".webp"
    : index >= 3
      ? "public/portraits/agent-" + (index - 3) + ".webp"
      : "public/portraits/" + ["brain", "workers", "vault"][index] + ".webp";
  const rgba = await sharp({
    create: { width, height, channels: 3, background: "#fff" },
  })
    .joinChannel(pixels, { raw: { width, height, channels: 1 } })
    .raw()
    .toBuffer();
  await sharp(rgba, { raw: { width, height, channels: 4 } })
    .resize(index < 3 ? 1260 : 700)
    .webp({ alphaQuality: 60 })
    .toFile(file);
  if (feature) return;
  const icon = sharp(file).resize(index < 3 ? 168 : 112);
  // A denser ink mask keeps the tiny role symbols legible on charcoal.
  if (index >= 3) icon.linear([1, 1, 1, 1.65], [0, 0, 0, 0]);
  await icon
    .webp({ alphaQuality: 80 })
    .toFile(file.replace(".webp", "-small.webp"));
}
if (!process.argv.includes("--features"))
  for (let i = 0; i < 3 + agentInks.length; i++) await poster(i);
for (let i = 3; i <= 7; i++) await poster(i, true);
