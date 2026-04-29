/**
 * Сжимает JPG/JPEG в public/services для ускорения загрузки.
 * Запуск: node scripts/compress-images.mjs
 */
import sharp from "sharp";
import { readdir, stat, rename, unlink } from "fs/promises";
import { join } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const servicesDir = join(__dirname, "..", "public", "services");

async function compressImages() {
  const files = await readdir(servicesDir);
  const imgFiles = files.filter(
    (f) => f.toLowerCase().endsWith(".jpg") || f.toLowerCase().endsWith(".jpeg")
  );

  if (imgFiles.length === 0) {
    console.log("JPG файлов не найдено.");
    return;
  }

  console.log(`Сжатие ${imgFiles.length} изображений (качество 85%)...`);

  for (const file of imgFiles) {
    const inputPath = join(servicesDir, file);
    const tempPath = join(servicesDir, `._tmp_${file}`);

    try {
      await sharp(inputPath)
        .jpeg({ quality: 85, mozjpeg: true })
        .toFile(tempPath);

      const { size: origSize } = await stat(inputPath);
      const { size: newSize } = await stat(tempPath);
      const saved = Math.round((1 - newSize / origSize) * 100);

      await rename(tempPath, inputPath);
      console.log(
        `  ✓ ${file} ${saved > 0 ? `(-${saved}%)` : "(без изменений)"}`
      );
    } catch (err) {
      console.error(`  ✗ ${file}:`, err.message);
      try {
        await unlink(tempPath);
      } catch {}
    }
  }

  console.log("Готово.");
}

compressImages();
