// Run one sync from the command line (local testing, or a manual backfill):
//   cd server && npm run sync
import { runSync } from '../src/sync.js';

const status = await runSync();
process.exit(status.ok ? 0 : 1);
