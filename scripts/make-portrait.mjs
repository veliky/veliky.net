// Builds src/assets/portrait.png from the old site's ASCII-art avatar.
// The avatar is a teal glyph pattern on transparency; only its alpha channel
// matters. We normalize the alpha to full range, lift mid tones with a gamma
// so the face reads at small sizes, upscale 2x (nearest, so glyphs stay crisp
// on hi-dpi) and output white pixels + that alpha. The site then uses it as a
// CSS mask, so one asset takes any theme colour.
//
// Usage: node scripts/make-portrait.mjs <path-to-old-site>/img/avatar.png
import sharp from "sharp";

const input = process.argv[2];
if (!input) {
  console.error("usage: node scripts/make-portrait.mjs <avatar.png>");
  process.exit(1);
}

const GAMMA = 0.6;
const SCALE = 2;
const OUT = "src/assets/portrait.png";

const { data, info } = await sharp(input)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const pixels = info.width * info.height;
let max = 0;
for (let i = 0; i < pixels; i++) max = Math.max(max, data[i * 4 + 3]);

// Normalize + gamma, then upscale by pixel replication (nearest neighbour).
const width = info.width * SCALE;
const height = info.height * SCALE;
const alpha = Buffer.alloc(width * height);
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const src = Math.floor(y / SCALE) * info.width + Math.floor(x / SCALE);
    alpha[y * width + x] = Math.round(
      Math.pow(data[src * 4 + 3] / max, GAMMA) * 255,
    );
  }
}
await sharp({
  create: { width, height, channels: 3, background: "#ffffff" },
})
  .joinChannel(alpha, { raw: { width, height, channels: 1 } })
  .png({ compressionLevel: 9 })
  .toFile(OUT);

console.log(`wrote ${OUT} (${width}x${height}), source alpha max ${max}`);
