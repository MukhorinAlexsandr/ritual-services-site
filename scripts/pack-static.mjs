import { execSync } from "node:child_process";
import { existsSync, unlinkSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "out");
const zipPath = join(root, "ritual-site-upload.zip");

if (!existsSync(outDir)) {
  console.error("Папка out/ не найдена. Сначала выполните: npm run build:static");
  process.exit(1);
}

if (existsSync(zipPath)) unlinkSync(zipPath);

const zipArg = zipPath.replace(/\\/g, "/");
execSync(`tar -a -c -f "${zipArg}" .`, { cwd: outDir, stdio: "inherit" });

console.log("\nГотово:", zipPath);
