// Runs before `next build`: writes WebP cover thumbnails and sitemap.xml into public/ (both gitignored).
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import BOOK_LIBRARY from "../src/server/storage/books.ts";

const SITE_URL = "https://orlybooks.com";
const COVERS_DIR = "public/book_covers";
const THUMBS_DIR = "public/thumbs";
const THUMB_WIDTHS = [400, 800];

async function isFresh(source: string, target: string) {
  try {
    return (await stat(target)).mtimeMs >= (await stat(source)).mtimeMs;
  } catch {
    return false;
  }
}

async function buildThumbs() {
  const files = (await readdir(COVERS_DIR)).filter((f) =>
    /\.(jpe?g|png)$/i.test(f),
  );
  for (const width of THUMB_WIDTHS) {
    await mkdir(path.join(THUMBS_DIR, String(width)), { recursive: true });
  }
  await Promise.all(
    files.map(async (file) => {
      const source = path.join(COVERS_DIR, file);
      const name = file.replace(/\.[^.]+$/, ".webp");
      for (const width of THUMB_WIDTHS) {
        const target = path.join(THUMBS_DIR, String(width), name);
        if (await isFresh(source, target)) continue;
        await sharp(source)
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: 78 })
          .toFile(target);
      }
    }),
  );
  console.log(`thumbs: ${files.length} covers x ${THUMB_WIDTHS.length} sizes`);
}

async function buildSitemap() {
  const latest = BOOK_LIBRARY.map((b) => b.createdAt)
    .sort()
    .at(-1);
  const urls = [
    { loc: SITE_URL, lastmod: latest, priority: "1.0" },
    ...BOOK_LIBRARY.map((b) => ({
      loc: `${SITE_URL}/books/${b.id}`,
      lastmod: b.createdAt,
      priority: "0.8",
    })),
  ];
  const body = urls
    .map(
      (u) =>
        `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`,
    )
    .join("\n");
  await writeFile(
    "public/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
  );
  console.log(`sitemap: ${urls.length} urls`);
}

await Promise.all([buildThumbs(), buildSitemap()]);
