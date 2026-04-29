/**
 * Конвертирует фото для карточки "Покрывала, одежда для усопших".
 * 1. Все PNG в public/services → JPG
 * 2. Файлы НЕ с именем pokryvala-* переименовываются в pokryvala-1.jpg, pokryvala-2.jpg...
 *
 * Добавьте фото (png/jpeg) в public/services, затем:
 *   node scripts/convert-pokryvala.mjs
 */
import sharp from "sharp";
import { readdir, unlink } from "fs/promises";
import { join } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const servicesDir = join(__dirname, "..", "public", "services");

async function convertPokryvala() {
  const files = await readdir(servicesDir);
  const pngFiles = files.filter((f) => f.toLowerCase().endsWith(".png"));

  // Находим существующие pokryvala-N.jpg чтобы узнать следующий номер
  const existing = files
    .filter((f) => /^pokryvala-\d+\.(jpg|jpeg)$/i.test(f))
    .map((f) => parseInt(f.match(/\d+/)?.[0] || "0", 10));
  let nextNum = existing.length > 0 ? Math.max(...existing) + 1 : 1;

  if (pngFiles.length === 0) {
    console.log("Нет PNG файлов. Добавьте фото (pokryvala-1.png, pokryvala-2.png или любые .png) в public/services.");
    return;
  }

  console.log(`Найдено ${pngFiles.length} PNG. Конвертация в JPG...`);

  for (const file of pngFiles) {
    const inputPath = join(servicesDir, file);
    const isPokryvala = /^pokryvala-\d+\.png$/i.test(file);
    const outputName = isPokryvala
      ? file.replace(/\.png$/i, ".jpg")
      : `pokryvala-${nextNum++}.jpg`;
    const outputPath = join(servicesDir, outputName);

    try {
      await sharp(inputPath)
        .jpeg({ quality: 85, mozjpeg: true })
        .toFile(outputPath);
      await unlink(inputPath);
      console.log(`  ✓ ${file} → ${outputName}`);
    } catch (err) {
      console.error(`  ✗ ${file}:`, err.message);
    }
  }

  console.log("Готово.");
}

convertPokryvala();
