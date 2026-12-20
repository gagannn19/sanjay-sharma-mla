// Minimal Meta Graph API client: timeouts, retries for transient failures,
// and clear classification of token / permission / rate-limit errors.
import crypto from 'node:crypto';
import { config, log } from './config.js';

const RETRY_STATUS = new Set([408, 429, 500, 502, 503, 504]);
const TOKEN_CODES = new Set([102, 190, 463, 467]); // invalid / expired / revoked token
const PERMISSION_CODES = new Set([10, 200, 210, 220, 230, 299]);
const RATE_LIMIT_CODES = new Set([4, 17, 32, 613, 80001, 80002]);

export class GraphApiError extends Error {
  constructor(message, details = {}) {
    super(message);
    this.name = 'GraphApiError';
    Object.assign(this, details); // status, code, subcode, kind, fbtraceId
  }
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

// fetch() with a timeout and exponential backoff on network errors and 5xx/429.
export async function fetchWithRetry(url, { timeoutMs = 20000, retries = 3, ...init } = {}) {
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (attempt) await sleep(1000 * 2 ** (attempt - 1) + Math.random() * 300);
    try {
      const res = await fetch(url, { ...init, signal: AbortSignal.timeout(timeoutMs) });
      if (!RETRY_STATUS.has(res.status) || attempt === retries) return res;
      lastErr = new Error(`HTTP ${res.status}`);
      await res.body?.cancel();
    } catch (err) {
      lastErr = err; // network failure / DNS / timeout
    }
    log('WARNING', 'HTTP request failed, retrying', { attempt: attempt + 1, error: String(lastErr?.message || lastErr) });
  }
  throw new GraphApiError(`Network failure: ${lastErr?.message || lastErr}`, { kind: 'network' });
}

function classify(code, subcode) {
  if (TOKEN_CODES.has(code) || TOKEN_CODES.has(subcode)) return 'token';
  if (PERMISSION_CODES.has(code)) return 'permission';
  if (RATE_LIMIT_CODES.has(code)) return 'rate_limit';
  return 'api';
}

function withAuth(url) {
  const u = new URL(url);
  if (!u.searchParams.has('access_token')) u.searchParams.set('access_token', config.pageAccessToken);
  if (config.appSecret) {
    const proof = crypto.createHmac('sha256', config.appSecret).update(u.searchParams.get('access_token')).digest('hex');
    u.searchParams.set('appsecret_proof', proof);
  }
  return u.toString();
}

// GET a Graph API path ("/123/media") or a full paging URL. Never logs the URL (it contains the token).
export async function graphGet(pathOrUrl, params = {}) {
  if (!config.pageAccessToken) throw new GraphApiError('META_PAGE_ACCESS_TOKEN is not set', { kind: 'config' });
  const url = pathOrUrl.startsWith('https://')
    ? new URL(pathOrUrl)
    : new URL(`https://graph.facebook.com/${config.graphVersion}${pathOrUrl}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);

  const res = await fetchWithRetry(withAuth(url));
  const body = await res.json().catch(() => ({}));
  if (res.ok && !body.error) return body;

  const e = body.error || {};
  const kind = classify(e.code, e.error_subcode);
  const hint = {
    token: 'Access token expired or revoked: generate a new long-lived Page token (see docs/SOCIAL_SYNC.md).',
    permission: 'Missing permission: check the app has the required permissions and the Page/IG account is linked.',
    rate_limit: 'Graph API rate limit hit; the next scheduled run will continue.',
  }[kind];
  throw new GraphApiError(`${e.message || `HTTP ${res.status}`}${hint ? ` — ${hint}` : ''}`, {
    status: res.status, code: e.code, subcode: e.error_subcode, kind, fbtraceId: e.fbtrace_id,
  });
}

// Yields items newest-first across pages until `max` items or the end of the edge.
export async function* graphPaginate(path, params, max) {
  let page = await graphGet(path, params);
  let count = 0;
  while (page) {
    for (const item of page.data || []) {
      if (count++ >= max) return;
      yield item;
    }
    const next = page.paging?.next;
    page = next ? await graphGet(next) : null;
  }
}
