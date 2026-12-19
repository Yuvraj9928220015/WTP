import sharp from "sharp";
import fs from "fs";
import path from "path";

const PUBLIC_DIR = "public";
const BACKUP_DIR = "_originals-backup";
const SRC_DIRS = ["src", "app", "components", "pages"].filter((d) => fs.existsSync(d));
const SRC_EXTS = [".js", ".jsx", ".ts", ".tsx", ".css", ".mdx"];
const IMG_RE = /\.(jpe?g|png|tif|tiff)$/i;

const MAX_WIDTH = 1600;
const QUALITY = 75;

// ---- helpers ----
function walk(dir, filter) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (["node_modules", ".next", "out", ".git"].includes(entry.name)) continue;
      out = out.concat(walk(full, filter));
    } else if (filter(full)) {
      out.push(full);
    }
  }
  return out;
}

const safeName = (name) =>
  name
    .replace(/[\s()]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();

const toUrl = (p) => "/" + path.relative(PUBLIC_DIR, p).split(path.sep).join("/");

// ---- 1. convert ----
const images = walk(PUBLIC_DIR, (f) => IMG_RE.test(f));
const map = {};
let savedBytes = 0;

for (const file of images) {
  const dir = path.dirname(file);
  const base = path.parse(file).name;
  const outFile = path.join(dir, `${safeName(base)}.webp`);

  try {
    await sharp(file)
      .rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(outFile);

    const before = fs.statSync(file).size;
    const after = fs.statSync(outFile).size;
    savedBytes += before - after;

    map[toUrl(file).toLowerCase()] = toUrl(outFile);

    const backupPath = path.join(BACKUP_DIR, path.relative(PUBLIC_DIR, file));
    fs.mkdirSync(path.dirname(backupPath), { recursive: true });
    fs.renameSync(file, backupPath);

    console.log(
      `✔ ${path.basename(file)} → ${path.basename(outFile)}  (${(before / 1024).toFixed(0)}KB → ${(after / 1024).toFixed(0)}KB)`
    );
  } catch (err) {
    console.error(`✘ ${file}:`, err.message);
  }
}

const quotedPath = /(["'`])(\/[^"'`]+?\.(?:jpe?g|png|tif|tiff))\1/gi;
const cssUrl = /url\((["']?)(\/[^"')]+?\.(?:jpe?g|png|tif|tiff))\1\)/gi;

let changedFiles = 0;
for (const dir of SRC_DIRS) {
  const files = walk(dir, (f) => SRC_EXTS.includes(path.extname(f)));
  for (const f of files) {
    const original = fs.readFileSync(f, "utf8");

    let updated = original.replace(quotedPath, (m, q, p) => {
      const hit = map[p.toLowerCase()];
      return hit ? `${q}${hit}${q}` : m;
    });

    updated = updated.replace(cssUrl, (m, q, p) => {
      const hit = map[p.toLowerCase()];
      return hit ? `url(${q}${hit}${q})` : m;
    });

    if (updated !== original) {
      fs.writeFileSync(f, updated);
      changedFiles++;
      console.log("📝 updated:", f);
    }
  }
}

fs.writeFileSync("webp-map.json", JSON.stringify(map, null, 2));

console.log(`\nDone. ${images.length} images converted, ${changedFiles} code files updated.`);
console.log(`Space saved: ${(savedBytes / 1024 / 1024).toFixed(1)} MB`);
console.log("Mapping: webp-map.json | Backup: _originals-backup/");