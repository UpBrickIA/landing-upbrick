import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const directory = path.resolve("public/properties");
const widths = [480, 768, 1200, 1600];
const files = (await readdir(directory)).filter((file) => /\.jpe?g$/i.test(file));

for (const file of files) {
  const input = path.join(directory, file);
  const base = file.replace(/\.jpe?g$/i, "");
  for (const width of widths) {
    const image = sharp(input).resize({ width, withoutEnlargement: true });
    await image.clone().webp({ quality: 80 }).toFile(path.join(directory, `${base}-${width}.webp`));
    await image.clone().avif({ quality: 55 }).toFile(path.join(directory, `${base}-${width}.avif`));
  }
}

console.log(`[images] optimized ${files.length} source images at ${widths.length} widths`);
