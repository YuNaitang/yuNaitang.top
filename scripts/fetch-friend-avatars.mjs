/**
 * Fetch friend avatars (B站 API / Google Favicon) and cache to JSON.
 * Run: node scripts/fetch-friend-avatars.mjs
 *
 * Reads src/data/friends.json, writes src/data/friends-cache.json.
 * Pass --force to re-fetch all entries.
 */
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const FRIENDS_PATH = join(ROOT, 'src', 'data', 'friends.json');
const CACHE_PATH = join(ROOT, 'src', 'data', 'friends-cache.json');
const BILI_API = 'https://api.bilibili.com/x/space/acc/info?mid=';
const FAVICON_API = 'https://www.google.com/s2/favicons?domain=DOMAIN&sz=64';

function getBiliUid(url) {
  const m = url.match(/space\.bilibili\.com\/(\d+)/);
  return m ? m[1] : null;
}

function getDomain(url) {
  try { return new URL(url).hostname; } catch { return null; }
}

function getFaviconUrl(domain) {
  return FAVICON_API.replace('DOMAIN', domain);
}

async function fetchJson(url, timeout = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    clearTimeout(timer);
    return null;
  }
}

async function main() {
  const raw = readFileSync(FRIENDS_PATH, 'utf-8');
  const links = JSON.parse(raw);
  console.log(`Parsed ${links.length} friends`);

  const oldCache = existsSync(CACHE_PATH)
    ? JSON.parse(readFileSync(CACHE_PATH, 'utf-8'))
    : {};

  const cache = { ...oldCache };
  let fetched = 0;
  const force = process.argv.includes('--force');

  for (const link of links) {
    const key = link.url;
    if (!force && cache[key]?.avatar) continue;

    const biliUid = getBiliUid(link.url);

    if (biliUid) {
      const data = await fetchJson(BILI_API + biliUid);
      if (data?.code === 0 && data.data?.face) {
        cache[key] = { avatar: data.data.face, name: data.data.name || link.name };
        fetched++;
        process.stdout.write('.');
      } else {
        delete cache[key];
      }
    } else {
      const domain = getDomain(link.url);
      if (domain) {
        cache[key] = { avatar: getFaviconUrl(domain), name: link.name };
        fetched++;
        process.stdout.write('.');
      }
    }
  }

  writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 2), 'utf-8');
  console.log(`\nDone: ${fetched} new, ${Object.keys(cache).length} total`);
}

main().catch(err => { console.error(err); process.exit(1); });
