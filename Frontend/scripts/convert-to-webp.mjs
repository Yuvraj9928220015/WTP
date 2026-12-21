import sharp from "sharp";
import fs from "fs";
import path from "path";

const PUBLIC_DIR = "public";
const BACKUP_DIR = "_originals-backup";
const MAX_WIDTH = 1600;
const QUALITY = 75;

const IMG_RE = /\.(jpe?g|png|tiff?)$/i;
const CODE_RE = /\.(js|jsx|mjs|ts|tsx|css|scss|md|mdx|json|html)$/i;
const SKIP_DIRS = ["node_modules", ".next", "out", "dist", "build", ".git", BACKUP_DIR];
const SKIP_FILES = ["package.json", "package-lock.json", "webp-map.json"];
const SKIP_IMG = /^(favicon|apple-|android-chrome|icon|og-)/i;

sharp.cache(false);

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return SKIP_DIRS.includes(e.name) && dir !== "" ? [] : walk(full);
    return [full];
  });
}

const relTo = (root, file) => path.relative(root, file).split(path.sep).join("/");

const safeName = (name) =>
  name.replace(/[\s()]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").toLowerCase();

const used = new Set();
function targetFor(rel) {
  const { dir, name, ext } = path.posix.parse(rel);
  const base = safeName(name);
  let out = path.posix.join(dir, `${base}.webp`);
  let n = 1;
  while (used.has(out.toLowerCase())) {
    const suffix = n === 1 ? ext.slice(1).toLowerCase() : n;
    out = path.posix.join(dir, `${base}-${suffix}.webp`);
    n++;
  }
  used.add(out.toLowerCase());
  return out;
}

const map = {};
const addMap = (oldRel, newRel) => {
  map[oldRel.toLowerCase()] = newRel;
  map[newRel.toLowerCase()] = newRel;
};

// ---- 1. Images convert (public + purana backup) ----
const sources = new Map();
for (const root of [BACKUP_DIR, PUBLIC_DIR]) {
  for (const file of walk(root)) {
    if (IMG_RE.test(file) && !SKIP_IMG.test(path.basename(file))) {
      sources.set(relTo(root, file), file);
    }
  }
}

for (const rel of [...sources.keys()].sort()) {
  const file = sources.get(rel);
  const newRel = targetFor(rel);
  const outFile = path.join(PUBLIC_DIR, newRel);

  try {
    const buffer = await sharp(file)
      .rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toBuffer();

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.rmSync(outFile, { force: true }); // Windows pe purana capital naam hatane ke liye
    fs.writeFileSync(outFile, buffer);
    addMap(rel, newRel);

    if (path.normalize(file).startsWith(PUBLIC_DIR + path.sep)) {
      const backup = path.join(BACKUP_DIR, rel);
      fs.mkdirSync(path.dirname(backup), { recursive: true });
      fs.renameSync(file, backup);
    }
    console.log(`✔ ${rel} → ${newRel}`);
  } catch (err) {
    console.error(`✘ ${rel}:`, err.message);
  }
}

// ---- 2. Pehle se .webp files ke naam small karo ----
for (const file of walk(PUBLIC_DIR)) {
  const rel = relTo(PUBLIC_DIR, file);
  if (!/\.webp$/i.test(rel) || used.has(rel.toLowerCase()) || SKIP_IMG.test(path.basename(file))) continue;

  const newRel = targetFor(rel);
  if (newRel !== rel) {
    const temp = `${file}.tmp`;
    fs.renameSync(file, temp);
    fs.renameSync(temp, path.join(PUBLIC_DIR, newRel));
  }
  addMap(rel, newRel);
}

// ---- 3. Code aur JSON me path update ----
const missing = [];

function resolve(ref, file) {
  if (/^(https?:)?\/\/|^data:/i.test(ref)) return null;

  let decoded = ref;
  try { decoded = decodeURI(ref); } catch {}

  const [, prefix, rest] = decoded.match(/^(.*?public\/|\.\/|\/)?(.*)$/);
  const hit = map[rest.toLowerCase()];
  if (hit) return (prefix || "") + hit;

  if (IMG_RE.test(ref)) missing.push(`${file}: ${ref}`);
  return null;
}

const quoted = /(["'`])((?:(?!\1)[^\r\n])*?\.(?:jpe?g|png|tiff?|webp))\1/gi;
const cssUrl = /url\(([^"')\r\n]+?\.(?:jpe?g|png|tiff?|webp))\)/gi;

let changed = 0;
for (const file of walk(".")) {
  if (!CODE_RE.test(file) || SKIP_FILES.includes(path.basename(file))) continue;

  const original = fs.readFileSync(file, "utf8");
  const updated = original
    .replace(quoted, (m, q, ref) => {
      const next = resolve(ref, file);
      return next ? `${q}${next}${q}` : m;
    })
    .replace(cssUrl, (m, ref) => {
      const next = resolve(ref, file);
      return next ? `url(${next})` : m;
    });

  if (updated !== original) {
    fs.writeFileSync(file, updated);
    changed++;
    console.log("📝 updated:", file);
  }
}

fs.writeFileSync("webp-map.json", JSON.stringify(map, null, 2));
console.log(`\nDone. ${sources.size} images, ${changed} files updated.`);
if (missing.length) console.log("\n⚠️ Ye manually check karo:\n" + missing.join("\n"));