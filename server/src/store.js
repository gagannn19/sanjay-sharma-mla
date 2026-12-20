// Storage for synced posts. Two interchangeable backends:
//   gcp   — Firestore (post records) + Cloud Storage (re-hosted images). Used in production.
//   local — JSON file + local disk. Used for development / testing without GCP.
//
// Instagram/Facebook CDN image URLs are signed and expire, so images are always
// copied into our own storage; the gallery never hot-links the social CDN.
//
// Interface:
//   has(id) -> bool
//   add(post) -> bool        atomic insert; false if the id already exists (duplicate guard)
//   list(limit) -> posts[]   newest first, hidden posts excluded
//   saveImage(postId, index, buffer, contentType) -> public URL
//   setStatus(obj)           last sync result, for monitoring
import fs from 'node:fs/promises';
import path from 'node:path';
import { config } from './config.js';

const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/heic': 'heic' };
const objectName = (postId, i, type) => `social/${postId}/${i}.${EXT[type] || 'jpg'}`;

function visible(posts, limit) {
  return posts.filter(p => !p.hidden).slice(0, limit);
}

class GcpStore {
  async init() {
    if (!config.gcsBucket) throw new Error('GCS_BUCKET is not set');
    const [{ Firestore }, { Storage }] = await Promise.all([import('@google-cloud/firestore'), import('@google-cloud/storage')]);
    this.db = new Firestore({ ignoreUndefinedProperties: true });
    this.posts = this.db.collection(config.firestoreCollection);
    this.bucket = new Storage().bucket(config.gcsBucket);
    this.baseUrl = config.mediaBaseUrl || `https://storage.googleapis.com/${config.gcsBucket}`;
    return this;
  }

  async has(id) {
    return (await this.posts.doc(id).get()).exists;
  }

  async add(post) {
    try {
      await this.posts.doc(post.id).create(post); // create() fails if the doc exists
      return true;
    } catch (err) {
      if (err.code === 6) return false; // ALREADY_EXISTS
      throw err;
    }
  }

  async list(limit) {
    // over-fetch a little so hidden posts don't shrink the result (avoids needing a composite index)
    const snap = await this.posts.orderBy('postedAt', 'desc').limit(limit * 2 + 10).get();
    return visible(snap.docs.map(d => d.data()), limit);
  }

  async saveImage(postId, i, buffer, contentType) {
    const name = objectName(postId, i, contentType);
    await this.bucket.file(name).save(buffer, {
      resumable: false,
      contentType,
      metadata: { cacheControl: 'public, max-age=31536000, immutable' },
    });
    return `${this.baseUrl}/${name}`;
  }

  async setStatus(status) {
    await this.db.collection(`${config.firestoreCollection}_meta`).doc('lastSync').set(status);
  }
}

class LocalStore {
  async init() {
    this.dir = config.localDataDir;
    this.file = path.join(this.dir, 'posts.json');
    this.mediaDir = path.join(this.dir, 'media');
    await fs.mkdir(this.mediaDir, { recursive: true });
    try {
      this.data = JSON.parse(await fs.readFile(this.file, 'utf8'));
    } catch {
      this.data = {};
    }
    this.baseUrl = config.mediaBaseUrl || '/social-media';
    return this;
  }

  async #flush() {
    const tmp = `${this.file}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(this.data, null, 2));
    await fs.rename(tmp, this.file);
  }

  async has(id) {
    return id in this.data;
  }

  async add(post) {
    if (post.id in this.data) return false;
    this.data[post.id] = post;
    await this.#flush();
    return true;
  }

  async list(limit) {
    const all = Object.values(this.data).sort((a, b) => b.postedAt.localeCompare(a.postedAt));
    return visible(all, limit);
  }

  async saveImage(postId, i, buffer, contentType) {
    const name = objectName(postId, i, contentType);
    const file = path.join(this.mediaDir, name);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, buffer);
    return `${this.baseUrl}/${name}`;
  }

  async setStatus(status) {
    await fs.writeFile(path.join(this.dir, 'last-sync.json'), JSON.stringify(status, null, 2));
  }
}

let storePromise;
export function getStore() {
  storePromise ||= (config.storageBackend === 'gcp' ? new GcpStore() : new LocalStore()).init().catch(err => {
    storePromise = null; // allow a retry on the next call
    throw err;
  });
  return storePromise;
}
