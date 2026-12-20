// Fetches photo posts from the official Instagram Graph API and Facebook Pages API
// and normalises them to one shape:
//   { id, platform, platformPostId, caption, permalink, postedAt, imageUrls[] }
import { config } from './config.js';
import { graphPaginate, GraphApiError } from './graph.js';

const iso = s => new Date(s).toISOString();

// Instagram Business/Creator account linked to the Facebook Page.
// Images and carousels are kept; videos/reels are skipped (they live in the Videos section).
async function* instagram() {
  if (!config.igUserId) throw new GraphApiError('IG_USER_ID is not set', { kind: 'config' });
  const fields = 'id,caption,media_type,media_url,permalink,timestamp,children{media_type,media_url}';
  for await (const m of graphPaginate(`/${config.igUserId}/media`, { fields, limit: '25' }, config.maxPostsPerSource)) {
    let imageUrls = [];
    if (m.media_type === 'IMAGE') imageUrls = [m.media_url];
    else if (m.media_type === 'CAROUSEL_ALBUM') {
      imageUrls = (m.children?.data || []).filter(c => c.media_type === 'IMAGE').map(c => c.media_url);
    }
    yield {
      id: `instagram_${m.id}`,
      platform: 'instagram',
      platformPostId: m.id,
      caption: m.caption || '',
      permalink: m.permalink || '',
      postedAt: iso(m.timestamp),
      imageUrls: imageUrls.filter(Boolean),
    };
  }
}

// Posts published by the Facebook Page. Photo and album posts are kept;
// links, videos and profile/cover picture changes are skipped.
const FB_SKIP_TYPES = new Set(['profile_media', 'cover_photo']);
const fbImage = a => (a?.media_type === 'photo' ? a.media?.image?.src : null);

async function* facebook() {
  if (!config.fbPageId) throw new GraphApiError('FB_PAGE_ID is not set', { kind: 'config' });
  const fields = 'id,message,created_time,permalink_url,attachments{media_type,type,media,subattachments.limit(20){media_type,type,media}}';
  for await (const p of graphPaginate(`/${config.fbPageId}/posts`, { fields, limit: '25' }, config.maxPostsPerSource)) {
    const imageUrls = [];
    for (const a of p.attachments?.data || []) {
      if (FB_SKIP_TYPES.has(a.type)) continue;
      if (a.media_type === 'album') (a.subattachments?.data || []).forEach(s => imageUrls.push(fbImage(s)));
      else imageUrls.push(fbImage(a));
    }
    yield {
      id: `facebook_${p.id}`,
      platform: 'facebook',
      platformPostId: p.id,
      caption: p.message || '',
      permalink: p.permalink_url || '',
      postedAt: iso(p.created_time),
      imageUrls: imageUrls.filter(Boolean),
    };
  }
}

export const sources = { instagram, facebook };
