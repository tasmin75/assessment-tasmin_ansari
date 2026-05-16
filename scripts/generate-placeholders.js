import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const grey = { r: 217, g: 217, b: 217 };

const placeholders = [
  { name: "image-1.png", width: 220, height: 90 },
  { name: "image-2.png", width: 1120, height: 406 },
  { name: "image-3.png", width: 200, height: 200 },
];

for (const p of placeholders) {
  await sharp({
    create: {
      width: p.width,
      height: p.height,
      channels: 3,
      background: grey,
    },
  })
    .png()
    .toFile(path.join(__dirname, "../src/images", p.name));
  console.log(`Generated ${p.name} (${p.width}x${p.height})`);
}
