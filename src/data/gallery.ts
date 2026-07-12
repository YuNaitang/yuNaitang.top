import { readdirSync, existsSync, mkdirSync, statSync } from 'fs';
import { join, extname, parse } from 'path';
import sharp from 'sharp';

export interface GalleryImage {
  src: string;
  srcWebp: string;
  thumb: string;
  thumbWebp: string;
  title: string;
  category: string;
}

const RAW_DIR = join(process.cwd(), 'public', 'uploads', 'gallery', 'raw');
const FULL_DIR = join(process.cwd(), 'public', 'uploads', 'gallery', 'full');
const THUMBS_DIR = join(process.cwd(), 'public', 'uploads', 'gallery', 'thumbs');
const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg']);

// Custom titles for specific images — add entries here to override auto-title.
// Key = filename in raw/ directory (e.g. "photo.png")
const TITLE_OVERRIDES: Record<string, { title: string; category: string }> = {
  '20260522_96d840c1bf743c63.png': { title: '服务器截图 1', category: 'MC 服务器' },
  '20260522_f8fdee8619e5c594.png': { title: '服务器截图 2', category: 'MC 服务器' },
};

function ensureDir(dir: string) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

/** Generate full-size WebP and thumbnails for an image if they don't exist yet. */
async function ensureDerivatives(filename: string): Promise<void> {
  try {
    const name = parse(filename).name;
    const srcPath = join(RAW_DIR, filename);
    if (!existsSync(srcPath)) return;

    // Full-size WebP
    ensureDir(FULL_DIR);
    const webpPath = join(FULL_DIR, `${name}.webp`);
    if (!existsSync(webpPath)) {
      await sharp(srcPath).webp({ quality: 85 }).toFile(webpPath);
    }

    // Thumbnails (always .png for broad browser support + .webp for modern browsers)
    ensureDir(THUMBS_DIR);
    const thumbPngPath = join(THUMBS_DIR, `${name}.png`);
    const thumbWebpPath = join(THUMBS_DIR, `${name}.webp`);

    if (!existsSync(thumbPngPath) || !existsSync(thumbWebpPath)) {
      const resized = sharp(srcPath).resize(400, undefined, {
        fit: 'outside',
        withoutEnlargement: true,
      });

      if (!existsSync(thumbPngPath)) {
        await resized.clone().png().toFile(thumbPngPath);
      }
      if (!existsSync(thumbWebpPath)) {
        await resized.clone().webp({ quality: 80, nearLossless: true }).toFile(thumbWebpPath);
      }
    }
  } catch (err) {
    console.error(`[gallery] Failed to process "${filename}":`, err);
  }
}

/** Turn a filename stem into a human-readable title. */
export function prettifyTitle(name: string): string {
  return name
    .replace(/[_-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Scan the gallery raw/ directory and return all images, newest first. */
export async function getGalleryImages(): Promise<GalleryImage[]> {
  ensureDir(RAW_DIR);
  ensureDir(FULL_DIR);
  ensureDir(THUMBS_DIR);

  const entries = readdirSync(RAW_DIR, { withFileTypes: true });

  const imageFiles = entries
    .filter((e) => e.isFile() && IMAGE_EXTS.has(extname(e.name).toLowerCase()))
    .sort((a, b) => {
      // Newest files first
      const mtimeA = statSync(join(RAW_DIR, a.name)).mtimeMs;
      const mtimeB = statSync(join(RAW_DIR, b.name)).mtimeMs;
      return mtimeB - mtimeA;
    });

  const images: GalleryImage[] = [];

  for (const file of imageFiles) {
    const name = parse(file.name).name;
    const override = TITLE_OVERRIDES[file.name];

    await ensureDerivatives(file.name);

    images.push({
      src: `/uploads/gallery/raw/${file.name}`,
      srcWebp: `/uploads/gallery/full/${name}.webp`,
      thumb: `/uploads/gallery/thumbs/${name}.png`,
      thumbWebp: `/uploads/gallery/thumbs/${name}.webp`,
      title: override?.title ?? prettifyTitle(name),
      category: override?.category ?? '',
    });
  }

  return images;
}
