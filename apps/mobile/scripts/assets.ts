import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { IOS_DIR } from './ios-project.ts';

/*
 * The app icon and launch screen (D35), drawn from the same favicon.svg as the website's
 * icons. Run `pnpm --filter @lumen/mobile assets` after changing it; the PNGs are committed.
 */
const svg = readFileSync(join(import.meta.dirname, '../../web/public/favicon.svg'), 'utf8');
const assets = join(IOS_DIR, 'App/Assets.xcassets');

// iOS rounds the corners itself and refuses icons with transparency: a square, opaque icon.
const square = svg.replace(
  /<rect width="512" height="512" rx="\d+"/,
  '<rect width="512" height="512"',
);
if (square === svg) throw new Error('favicon.svg: background rect not found');
await sharp(Buffer.from(square), { density: 1024 })
  .resize(1024, 1024)
  .flatten({ background: '#087F75' })
  .removeAlpha()
  .png()
  .toFile(join(assets, 'AppIcon.appiconset/AppIcon-512@2x.png'));

// The launch screen: the rounded icon centred on the app's light or dark background. The
// image fills the screen (aspect fill), so the icon sits in the middle of a large square.
const SIZE = 2732;
const ICON = 400;
const icon = await sharp(Buffer.from(svg), { density: 600 }).resize(ICON, ICON).png().toBuffer();
const splash = (background: string, file: string) =>
  sharp({ create: { width: SIZE, height: SIZE, channels: 3, background } })
    .composite([{ input: icon, left: (SIZE - ICON) / 2, top: (SIZE - ICON) / 2 }])
    .png()
    .toFile(join(assets, 'Splash.imageset', file));
await splash('#FBF8F4', 'splash-light.png');
await splash('#121114', 'splash-dark.png');
writeFileSync(
  join(assets, 'Splash.imageset/Contents.json'),
  `${JSON.stringify(
    {
      images: [
        { idiom: 'universal', filename: 'splash-light.png' },
        {
          idiom: 'universal',
          filename: 'splash-dark.png',
          appearances: [{ appearance: 'luminosity', value: 'dark' }],
        },
      ],
      info: { version: 1, author: 'xcode' },
    },
    null,
    2,
  )}\n`,
);
console.log('App icon and launch screen written.');
