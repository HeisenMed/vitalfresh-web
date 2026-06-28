import sharp from "sharp";
import path from "node:path";

const SRC = path.resolve("logo.png");          // original en raíz (no se toca)
const OUT = path.resolve("public/logo.png");    // versión con alpha

const { data, info } = await sharp(SRC)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
let cleared = 0;

for (let i = 0; i < data.length; i += channels) {
  const m = Math.min(data[i], data[i + 1], data[i + 2]);
  let alpha;
  if (m >= 245) alpha = 0;
  else if (m <= 225) alpha = 255;
  else alpha = Math.round((245 - m) * (255 / 20));
  if (alpha < 255) cleared++;
  data[i + 3] = Math.min(data[i + 3], alpha);
}

const out = await sharp(data, { raw: { width, height, channels } })
  .trim({ threshold: 10 }) // recorta el margen transparente alrededor del logo
  .png({ compressionLevel: 9 })
  .toFile(OUT);

console.log(
  `OK ${width}x${height} -> recortado ${out.width}x${out.height} (aspect ${(out.width / out.height).toFixed(2)}) · fondo afectado ${((cleared / (width * height)) * 100).toFixed(1)}% -> ${OUT}`
);
