/**
 * Конвертирует PNG в JPG в папке public/services
 * Запуск: node scripts/convert-png-to-jpg.mjs
 */
import sharp from "sharp";
import { readdir, unlink } from "fs/promises";
import { join } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const servicesDir = join(__dirname, "..", "public", "services");

async function convertPngToJpg() {
  const files = await readdir(servicesDir);
  const pngFiles = files.filter((f) => f.toLowerCase().endsWith(".png"));

  if (pngFiles.length === 0) {
    console.log("PNG файлов не найдено.");
    return;
  }

  console.log(`Найдено ${pngFiles.length} PNG файлов. Конвертация в JPG...`);

  for (const pngFile of pngFiles) {
    const inputPath = join(servicesDir, pngFile);
    const jpgFile = pngFile.replace(/\.png$/i, ".jpg");
    const outputPath = join(servicesDir, jpgFile);

    try {
      await sharp(inputPath)
        .jpeg({ quality: 85, mozjpeg: true })
        .toFile(outputPath);
      await unlink(inputPath);
      console.log(`  ✓ ${pngFile} → ${jpgFile}`);
    } catch (err) {
      console.error(`  ✗ ${pngFile}:`, err.message);
    }
  }

  console.log("Готово.");
}

convertPngToJpg();
