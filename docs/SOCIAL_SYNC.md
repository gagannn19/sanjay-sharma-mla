# Automatic Instagram / Facebook → Gallery sync

New photos posted on the MLA's official Instagram and Facebook accounts appear in the website's
**Photo Gallery** automatically, with no manual uploads or redeploys.

## How it works

```
Cloud Scheduler (02:00 Asia/Kolkata, OIDC token)
        │  POST /internal/sync-social
        ▼
Cloud Run service (server/)  ──►  Meta Graph API (official, read-only)
        │                          • /{ig-user-id}/media   (images + carousels)
        │                          • /{page-id}/posts      (photo + album posts)
        ├─► Cloud Storage  social/<platform>_<postId>/<n>.jpg   (images re-hosted: Meta CDN URLs expire)
        └─► Firestore      socialPosts/<platform>_<postId>       (caption, date, permalink, image URLs)

Browser: index.html → js/main.js → GET /api/gallery → newest synced photos placed before the manual ones
```

* **No duplicates:** each post is saved under the document ID `instagram_<id>` / `facebook_<id>` using an atomic
  `create()`. Posts that are already stored are skipped, and paging stops after 10 stored posts in a row.
* **Manual photos untouched:** the 12 hard-coded gallery tiles in `index.html` stay as they are. If the API is
  down, visitors see exactly the old gallery.
* **What is synced:** Instagram single images and carousel images; Facebook photo and album posts. Videos/reels,
  link posts, text-only posts and profile/cover-picture changes are skipped.
* **Failures:** each request has a timeout and retries with backoff on network errors and 5xx responses. An
  expired or revoked token, a missing permission or a rate limit is logged as an `ERROR` with a clear hint, and
  the endpoint returns HTTP 500 so Cloud Scheduler records the failure and retries. If an image download fails,
  the post is skipped and tried again on the next run. A post is never saved half-done.

### Files

| Path | Purpose |
|---|---|
| `server/src/index.js` | Express server: static site, `GET /api/gallery`, `POST /internal/sync-social` |
| `server/src/sync.js` | One sync run (dedupe → download images → insert record) |
| `server/src/sources.js` | Instagram & Facebook fetch + normalisation |
| `server/src/graph.js` | Graph API client (timeouts, retries, error classification, `appsecret_proof`) |
| `server/src/store.js` | Firestore + Cloud Storage backend, or local JSON/disk for development |
| `server/src/auth.js` | Endpoint protection (Cloud Scheduler OIDC token or `X-Sync-Secret`) |
| `Dockerfile` | Cloud Run image |
| `.env.example` | All settings |

---

## 1. Meta (Instagram + Facebook) setup

A **single Page access token** covers both platforms.

1. **Instagram account type:** the MLA's Instagram must be a **Business** or **Creator** account, **linked to the
   Facebook Page** (Instagram app → Settings → Account type and tools; then Facebook Page → Settings → Linked
   accounts → Instagram).
2. **Create a Meta app:** go to <https://developers.facebook.com/apps> → *Create app* → type **Business**. Add the
   **Instagram** product ("API setup with Facebook login") and **Facebook Login for Business**.
3. **Permissions needed:** `pages_show_list`, `pages_read_engagement`, `instagram_basic`. Also add
   `business_management` if the Page is owned through Meta Business Manager.
   The app reads only the MLA's own Page and account, so **App Review is not required**, as long as the person
   generating the token is a Page admin **and** has a role on the app (Admin/Developer). The app can stay in
   Development mode.
4. **Get a Page token that doesn't expire.** Recommended: a **System User** in Meta Business Settings → Users →
   System users. Give it access to the Page and the app, then *Generate token* with the permissions above. The
   token never expires and isn't tied to anyone's personal login.
   Alternative using Graph API Explorer:
   ```bash
   # a) In Graph API Explorer: choose the app → "Get User Access Token" → tick the permissions → Generate.
   # b) Exchange it for a long-lived (60-day) user token:
   curl "https://graph.facebook.com/v23.0/oauth/access_token?grant_type=fb_exchange_token&client_id=APP_ID&client_secret=APP_SECRET&fb_exchange_token=SHORT_USER_TOKEN"
   # c) A Page token derived from a long-lived user token has no expiry:
   curl "https://graph.facebook.com/v23.0/me/accounts?fields=id,name,access_token&access_token=LONG_USER_TOKEN"
   ```
   Check it in the [Access Token Debugger](https://developers.facebook.com/tools/debug/accesstoken/). It should
   show **Expires: Never**.
5. **Find the IDs:**
   ```bash
   curl "https://graph.facebook.com/v23.0/me?fields=id,name,instagram_business_account&access_token=PAGE_TOKEN"
   # id → FB_PAGE_ID,  instagram_business_account.id → IG_USER_ID
   ```

> The Page token stops working if the admin who created it changes their password, is removed from the Page, or
> revokes the app, or if the app secret is reset. Sync logs then show `kind: "token"`. Generate a new token and
> update the secret (step 2.3 below). No redeploy is needed: `:latest` is read again on the next instance start,
> or run `gcloud run services update ... --update-secrets` to apply it now.

---

## 2. Google Cloud deployment

```bash
PROJECT=your-project-id
REGION=asia-south1                      # Mumbai
BUCKET=$PROJECT-gallery-media
gcloud config set project $PROJECT
```

### 2.1 Enable services, create Firestore + bucket
```bash
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com \
  firestore.googleapis.com cloudscheduler.googleapis.com secretmanager.googleapis.com

gcloud firestore databases create --location=$REGION     # Native mode; skip if one exists

gcloud storage buckets create gs://$BUCKET --location=$REGION --uniform-bucket-level-access
# gallery images are public website content:
gcloud storage buckets add-iam-policy-binding gs://$BUCKET --member=allUsers --role=roles/storage.objectViewer
```

### 2.2 Service accounts
```bash
gcloud iam service-accounts create gallery-runtime   --display-name="MLA site (Cloud Run)"
gcloud iam service-accounts create gallery-scheduler --display-name="MLA gallery sync (Scheduler)"
RUNTIME_SA=gallery-runtime@$PROJECT.iam.gserviceaccount.com
SCHEDULER_SA=gallery-scheduler@$PROJECT.iam.gserviceaccount.com

gcloud projects add-iam-policy-binding $PROJECT --member=serviceAccount:$RUNTIME_SA --role=roles/datastore.user
gcloud storage buckets add-iam-policy-binding gs://$BUCKET --member=serviceAccount:$RUNTIME_SA --role=roles/storage.objectAdmin
```

### 2.3 Secrets (never put tokens in env vars in plain text or in git)
```bash
read -rs META_TOKEN && printf '%s' "$META_TOKEN" | gcloud secrets create meta-page-token --data-file=-
read -rs APP_SECRET && printf '%s' "$APP_SECRET" | gcloud secrets create meta-app-secret --data-file=-
openssl rand -hex 32 | tr -d '\n' | gcloud secrets create gallery-sync-secret --data-file=-

for s in meta-page-token meta-app-secret gallery-sync-secret; do
  gcloud secrets add-iam-policy-binding $s --member=serviceAccount:$RUNTIME_SA --role=roles/secretmanager.secretAccessor
done
# rotating the token later:
#   printf '%s' "$NEW_TOKEN" | gcloud secrets versions add meta-page-token --data-file=-
```

### 2.4 Deploy
```bash
gcloud run deploy mla-site --source . --region $REGION --allow-unauthenticated \
  --service-account $RUNTIME_SA --timeout 600 --memory 512Mi \
  --set-env-vars STORAGE_BACKEND=gcp,GCS_BUCKET=$BUCKET,FB_PAGE_ID=XXXX,IG_USER_ID=XXXX,SYNC_SCHEDULER_SA=$SCHEDULER_SA \
  --set-secrets META_PAGE_ACCESS_TOKEN=meta-page-token:latest,META_APP_SECRET=meta-app-secret:latest,SYNC_SECRET=gallery-sync-secret:latest

URL=$(gcloud run services describe mla-site --region $REGION --format='value(status.url)')
gcloud run services update mla-site --region $REGION --update-env-vars SYNC_OIDC_AUDIENCE=$URL
```
The service is public because it serves the website. `/internal/sync-social` checks for itself that the request
carries a Google-signed token issued to `gallery-scheduler` (or the sync secret). Every other request gets `401`.

### 2.5 Schedule: every day at 02:00 IST
```bash
gcloud scheduler jobs create http social-gallery-sync --location $REGION \
  --schedule "0 2 * * *" --time-zone "Asia/Kolkata" \
  --uri "$URL/internal/sync-social" --http-method POST \
  --oidc-service-account-email $SCHEDULER_SA --oidc-token-audience "$URL" \
  --attempt-deadline 600s --max-retry-attempts 3 --min-backoff 10m

gcloud scheduler jobs run social-gallery-sync --location $REGION   # run once now (initial backfill)
```

### 2.6 Monitoring
* Cloud Scheduler → job history shows each run's success or failure.
* Logs: `resource.type="cloud_run_revision" jsonPayload.message="Social sync finished"`. The run summary is also
  stored in Firestore at `socialPosts_meta/lastSync`.
* Recommended: a log-based alert on `severity=ERROR AND jsonPayload.message=~"Social sync failed"` that emails the
  team. This catches expired tokens quickly.

---

## 3. Day-to-day

* **Hide a synced photo:** Firestore console → `socialPosts/<id>` → set `hidden` to `true`. Hide posts rather than
  deleting them: a deleted document would be synced again on the next run while the post is still online.
* **Manual sync:** `curl -X POST -H "X-Sync-Secret: $(gcloud secrets versions access latest --secret=gallery-sync-secret)" $URL/internal/sync-social`
* **Same photo on both platforms:** if the MLA cross-posts from Instagram to Facebook, set
  `SYNC_SOURCES=instagram` (or `facebook`) so each photo appears only once.
* **Avoid repeating the existing manual photos:** set `SYNC_SINCE=2026-11-01` (or whatever date you go live) so
  older posts aren't imported.
* **Graph API version:** `META_GRAPH_VERSION` (default `v23.0`). Meta retires versions about two years after
  release; bump it when the developer dashboard warns you.
* **Facebook image size:** photos from Facebook posts come at the size the Graph API provides for attachments
  (about 720 px wide). Instagram images are full size.

## 4. Local development

```bash
cp .env.example .env        # fill in META_PAGE_ACCESS_TOKEN, FB_PAGE_ID, IG_USER_ID, SYNC_SECRET
cd server && npm install
npm run sync                # one sync → server/.data/ (JSON + images)
npm run dev                 # http://localhost:8080
```
The local backend (`STORAGE_BACKEND=local`) needs no Google Cloud account.

Opening `index.html` directly from disk, or from any static host without the API, still works: the gallery just
shows the manual photos.
