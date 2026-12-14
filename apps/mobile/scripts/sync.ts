import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { BRAND } from '../../../packages/domain/src/brand.ts';
import { writeDisplayName } from './ios-project.ts';

/*
 * `pnpm mobile:sync` (D35): copies the app build into the iOS project, updates its native
 * plugins, and writes the display name from brand.ts, so a rename stays a one-line change.
 */
const appDir = join(import.meta.dirname, '..');
const webDir = join(appDir, '../web/build-ios/client');
if (!existsSync(join(webDir, 'index.html'))) {
  console.error('No app build found. Run `pnpm build:app` first (or `pnpm mobile:build`).');
  process.exit(1);
}
execFileSync(join(appDir, 'node_modules/.bin/cap'), ['sync', 'ios'], {
  cwd: appDir,
  stdio: 'inherit',
});
if (writeDisplayName(BRAND.name)) console.log(`Display name set to "${BRAND.name}".`);
