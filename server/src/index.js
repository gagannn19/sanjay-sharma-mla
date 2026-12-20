// Web server: serves the existing static website unchanged, plus
//   GET  /api/gallery          latest synced social photos (public, cached)
//   POST /internal/sync-social run a sync (protected; called by Cloud Scheduler daily at 2 AM IST)
import path from 'node:path';
import express from 'express';
import { config, log, ROOT_DIR } from './config.js';
import { requireSyncAuth } from './auth.js';
import { getStore } from './store.js';
import { runSync } from './sync.js';

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', true);

app.get('/healthz', (req, res) => res.send('ok'));

// ---- Public gallery feed ----
app.get('/api/gallery', async (req, res) => {
  if (config.corsOrigin) res.set('Access-Control-Allow-Origin', config.corsOrigin);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || config.galleryLimit, 1), 60);
  try {
    const store = await getStore();
    const posts = (await store.list(limit)).map(p => ({
      id: p.id,
      platform: p.platform,
      caption: p.caption,
      permalink: p.permalink,
      postedAt: p.postedAt,
      image: p.image,
      images: p.images,
    }));
    res.set('Cache-Control', 'public, max-age=300');
    res.json({ posts });
  } catch (err) {
    log('ERROR', 'GET /api/gallery failed', { error: err.message });
    res.set('Cache-Control', 'no-store');
    res.status(503).json({ posts: [] }); // frontend falls back to the manual gallery
  }
});

// ---- Scheduled sync ----
let syncRunning = false;
app.post('/internal/sync-social', requireSyncAuth, async (req, res) => {
  if (syncRunning) return res.status(409).json({ error: 'Sync already running' });
  syncRunning = true;
  try {
    const status = await runSync();
    // non-2xx makes Cloud Scheduler record a failure and retry (e.g. expired token)
    res.status(status.ok ? 200 : 500).json(status);
  } catch (err) {
    log('ERROR', 'Sync crashed', { error: err.message, stack: err.stack });
    res.status(500).json({ ok: false, error: err.message });
  } finally {
    syncRunning = false;
  }
});

// ---- Static website (only the public folders; never server/, .env, .git) ----
const staticOpts = { maxAge: '1h' };
for (const dir of ['css', 'js', 'images', 'videos']) {
  app.use(`/${dir}`, express.static(path.join(ROOT_DIR, dir), staticOpts));
}
if (config.storageBackend === 'local') {
  app.use('/social-media', express.static(path.join(config.localDataDir, 'media'), staticOpts));
}
app.get(['/', '/index.html'], (req, res) => res.sendFile(path.join(ROOT_DIR, 'index.html')));

app.listen(config.port, () => {
  log('INFO', `Server listening on :${config.port}`, { storage: config.storageBackend, sources: config.sources });
});
