// One sync run: fetch recent posts from each enabled source, skip ones already stored,
// copy their images into our storage, then insert the post record.
// A post is only written after all its images are saved, so a failure never leaves a
// half-saved post — it is simply retried on the next run.
import { config, log } from './config.js';
import { fetchWithRetry } from './graph.js';
import { sources } from './sources.js';
import { getStore } from './store.js';

const MAX_IMAGE_BYTES = 15 * 1024 * 1024;

async function downloadImage(url) {
  const res = await fetchWithRetry(url, { timeoutMs: 30000, retries: 2 });
  if (!res.ok) throw new Error(`image download failed: HTTP ${res.status}`);
  const contentType = (res.headers.get('content-type') || '').split(';')[0].trim();
  if (!contentType.startsWith('image/')) throw new Error(`unexpected content-type "${contentType}"`);
  const buffer = Buffer.from(await res.arrayBuffer());
  if (buffer.length > MAX_IMAGE_BYTES) throw new Error(`image too large (${buffer.length} bytes)`);
  return { buffer, contentType };
}

async function syncSource(name, store) {
  const r = { fetched: 0, added: 0, alreadyStored: 0, noPhotos: 0, failed: 0 };
  let knownInARow = 0;

  for await (const post of sources[name]()) {
    if (config.since && new Date(post.postedAt) < config.since) break; // newest-first, so the rest is older
    r.fetched++;

    if (await store.has(post.id)) {
      r.alreadyStored++;
      if (++knownInARow >= config.stopAfterKnown) break; // caught up with previous runs
      continue;
    }
    knownInARow = 0;

    if (!post.imageUrls.length) {
      r.noPhotos++;
      continue;
    }

    try {
      const images = [];
      for (const [i, url] of post.imageUrls.slice(0, config.maxImagesPerPost).entries()) {
        const { buffer, contentType } = await downloadImage(url);
        images.push(await store.saveImage(post.id, i, buffer, contentType));
      }
      const { imageUrls, ...record } = post; // don't store the expiring CDN URLs
      const created = await store.add({ ...record, image: images[0], images, hidden: false, syncedAt: new Date().toISOString() });
      if (created) {
        r.added++;
        log('INFO', 'Added social post to gallery', { id: post.id, images: images.length });
      } else {
        r.alreadyStored++; // another run inserted it concurrently
      }
    } catch (err) {
      r.failed++;
      log('ERROR', 'Failed to store social post; will retry next run', { id: post.id, error: err.message });
    }
  }
  return r;
}

export async function runSync() {
  const startedAt = new Date().toISOString();
  const store = await getStore();
  const results = {};

  for (const name of config.sources) {
    if (!sources[name]) {
      results[name] = { error: { message: `Unknown source "${name}"`, kind: 'config' } };
      continue;
    }
    try {
      results[name] = await syncSource(name, store);
    } catch (err) {
      // token / permission / network / rate-limit errors for this source; other sources still run
      results[name] = { error: { message: err.message, kind: err.kind || 'unknown', code: err.code, fbtraceId: err.fbtraceId } };
      log('ERROR', `Social sync failed for ${name}`, { source: name, ...results[name].error });
    }
  }

  const status = {
    ok: Object.values(results).every(r => !r.error),
    startedAt,
    finishedAt: new Date().toISOString(),
    results,
  };
  try {
    await store.setStatus(status);
  } catch (err) {
    log('WARNING', 'Could not save sync status', { error: err.message });
  }
  log(status.ok ? 'INFO' : 'ERROR', 'Social sync finished', status);
  return status;
}
