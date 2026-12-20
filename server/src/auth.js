// Protects POST /internal/sync-social.
// Production: Cloud Scheduler sends a Google-signed OIDC token. We verify the signature,
// the audience AND that it was issued to our scheduler service account (checking the
// audience alone is not enough: any Google account can mint a token for any audience).
// Manual / local runs: send header "X-Sync-Secret: <SYNC_SECRET>".
import crypto from 'node:crypto';
import { OAuth2Client } from 'google-auth-library';
import { config, log } from './config.js';

const oidc = new OAuth2Client();
const oidcEnabled = Boolean(config.oidcAudience && config.schedulerServiceAccount);

if (config.oidcAudience && !config.schedulerServiceAccount) {
  log('WARNING', 'SYNC_OIDC_AUDIENCE is set but SYNC_SCHEDULER_SA is not; OIDC auth is disabled');
}

function secretMatches(given) {
  if (!config.syncSecret || !given) return false;
  const a = crypto.createHash('sha256').update(given).digest();
  const b = crypto.createHash('sha256').update(config.syncSecret).digest();
  return crypto.timingSafeEqual(a, b);
}

async function oidcValid(header) {
  const m = /^Bearer\s+(.+)$/i.exec(header || '');
  if (!oidcEnabled || !m) return false;
  try {
    const ticket = await oidc.verifyIdToken({ idToken: m[1], audience: config.oidcAudience });
    const p = ticket.getPayload();
    return Boolean(p?.email_verified && p.email?.toLowerCase() === config.schedulerServiceAccount);
  } catch (err) {
    log('WARNING', 'Rejected sync request: invalid OIDC token', { error: err.message });
    return false;
  }
}

export async function requireSyncAuth(req, res, next) {
  if (!oidcEnabled && !config.syncSecret) {
    return res.status(503).json({ error: 'Sync endpoint is not configured' });
  }
  if (secretMatches(req.get('x-sync-secret')) || (await oidcValid(req.get('authorization')))) return next();
  res.status(401).json({ error: 'Unauthorized' });
}
