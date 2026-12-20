// All settings come from environment variables (see .env.example). Secrets are never hard-coded.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const env = process.env;
const list = v => (v || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
const int = (v, fallback) => (Number.isFinite(parseInt(v, 10)) ? parseInt(v, 10) : fallback);

// repo root: holds index.html, css/, js/, images/, videos/
export const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export const config = {
  port: int(env.PORT, 8080),

  // Meta Graph API
  graphVersion: env.META_GRAPH_VERSION || 'v23.0',
  pageAccessToken: env.META_PAGE_ACCESS_TOKEN || '',
  appSecret: env.META_APP_SECRET || '', // optional: adds appsecret_proof to every call
  fbPageId: env.FB_PAGE_ID || '',
  igUserId: env.IG_USER_ID || '',

  // Sync behaviour
  sources: list(env.SYNC_SOURCES || 'instagram,facebook'),
  maxPostsPerSource: int(env.SYNC_MAX_POSTS, 50), // how far back one run looks
  maxImagesPerPost: int(env.SYNC_MAX_IMAGES_PER_POST, 10),
  stopAfterKnown: int(env.SYNC_STOP_AFTER_KNOWN, 10), // stop paging after N already-stored posts in a row
  since: env.SYNC_SINCE ? new Date(env.SYNC_SINCE) : null, // ignore posts older than this (ISO date)

  // Storage: "gcp" (Firestore + Cloud Storage) or "local" (JSON file + disk, for development)
  storageBackend: env.STORAGE_BACKEND || (env.K_SERVICE ? 'gcp' : 'local'),
  firestoreCollection: env.FIRESTORE_COLLECTION || 'socialPosts',
  gcsBucket: env.GCS_BUCKET || '',
  mediaBaseUrl: (env.MEDIA_BASE_URL || '').replace(/\/$/, ''),
  localDataDir: env.LOCAL_DATA_DIR || path.join(ROOT_DIR, 'server', '.data'),

  // Protecting POST /internal/sync-social
  oidcAudience: env.SYNC_OIDC_AUDIENCE || '', // usually the Cloud Run service URL
  schedulerServiceAccount: (env.SYNC_SCHEDULER_SA || '').toLowerCase(),
  syncSecret: env.SYNC_SECRET || '',

  // Public gallery API
  galleryLimit: int(env.GALLERY_LIMIT, 12),
  corsOrigin: env.CORS_ORIGIN || '', // only needed if the static site is hosted on another domain
};

// Structured logs: Cloud Logging picks up "severity" from JSON lines.
export function log(severity, message, extra = {}) {
  const line = JSON.stringify({ severity, message, ...extra });
  (severity === 'ERROR' || severity === 'WARNING' ? console.error : console.log)(line);
}
