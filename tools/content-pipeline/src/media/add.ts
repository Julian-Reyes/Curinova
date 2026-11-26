/*
 * Adds lesson images (D15/P10, P14).
 *
 *   pnpm media:add <folder>
 *
 * Name each file in <folder> <lesson>_<slot>.<png|jpg|jpeg|webp>, where <lesson> is the
 * folder name under content/lessons/ (or content/drafts/lessons/ for a lesson still in
 * review) and <slot> is:
 *   discover  the full-screen Discover card (9:16 or taller works best)
 *   deeper    the Go Deeper hero and Explore lesson card (centre-cropped to 12:7)
 *   review    the Review question image (centre-cropped to 16:9; must not give the answer away)
 *   diagram   the "How it works" picture in Go Deeper (centre-cropped to 2:1, D23)
 * A Discover image whose subject would sit behind the title can be shifted up by a share
 * of its height: tides_discover-up20.jpg.
 * A topic's picture (Explore tile and topic page) is named topic_<topic id>, e.g.
 * topic_space.jpg; it is centre-cropped to 3:2 and recorded in content/topics.json.
 *
 * Each image is written to apps/web/public/media/<lesson>/<slot>.webp plus a 2/3-size
 * "-sm" file, and recorded in the lesson's (or draft's) concept.json with an unknown origin and no alt
 * text: content:validate fails until both are filled in (P11). Originals move to
 * <folder>/processed/ and never enter the repository.
 */
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, rename, writeFile } from 'node:fs/promises';
import { dirname, extname, isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MEDIA_SLOTS, mediaKey, smallWidth, type LessonImage, type MediaSlot } from '@lumen/domain';
import * as prettier from 'prettier';
import sharp from 'sharp';
import { QUALITY, fileHash, processImage } from './process';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..');
const EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp']);
const TOPIC_FILE = /^topic_([a-z0-9_]+)$/;
const TOPIC_SIZE = { width: 1200, height: 800 };
const FILE_NAME = new RegExp(`^([a-z0-9_]+)_(${MEDIA_SLOTS.join('|')})(?:-up(\\d{1,2}))?$`);

async function writeJson(path: string, value: unknown) {
  const options = (await prettier.resolveConfig(path)) ?? {};
  const json = JSON.stringify(value, null, 2);
  await writeFile(path, await prettier.format(json, { ...options, filepath: path }));
}

/** Topic picture: centre-cropped to 3:2, recorded in topics.json (origin unknown until filled in). */
async function addTopicImage(
  source: string,
  topicId: string,
  today: string,
): Promise<true | string> {
  const topicsPath = join(repoRoot, 'content/topics.json');
  const topics = JSON.parse(await readFile(topicsPath, 'utf8')) as {
    id: string;
    image?: LessonImage;
  }[];
  const topic = topics.find((t) => t.id === topicId);
  if (!topic) return `no topic "${topicId}" in content/topics.json`;
  const { width, height } = TOPIC_SIZE;
  const full = await sharp(await readFile(source))
    .resize(width, height, { fit: 'cover', position: 'centre' })
    .toBuffer();
  const sw = smallWidth(width);
  const sh = Math.round((height * sw) / width);
  const dir = join(repoRoot, 'apps/web/public/media/topics');
  await mkdir(dir, { recursive: true });
  const encoded = await sharp(full).webp({ quality: QUALITY }).toBuffer();
  await writeFile(join(dir, `${topicId}.webp`), encoded);
  await writeFile(
    join(dir, `${topicId}-sm.webp`),
    await sharp(full).resize(sw, sh).webp({ quality: QUALITY }).toBuffer(),
  );
  topic.image = {
    width,
    height,
    alt: {},
    origin: { kind: 'unknown' },
    accuracyReviewedBy: null,
    addedAt: today,
    hash: fileHash(encoded),
  };
  await writeJson(topicsPath, topics);
  return true;
}

async function main() {
  const arg = process.argv[2];
  if (!arg) {
    console.error('Usage: pnpm media:add <folder with lesson_slot images>');
    process.exitCode = 2;
    return;
  }
  const base = process.env.INIT_CWD ?? process.cwd();
  const inbox = isAbsolute(arg) ? arg : resolve(base, arg);
  const today = new Date().toISOString().slice(0, 10);
  const done: string[] = [];
  const skipped: string[] = [];

  for (const file of (await readdir(inbox)).sort()) {
    if (file.startsWith('.')) continue;
    const ext = extname(file).toLowerCase();
    if (!EXTENSIONS.has(ext)) {
      if (ext) skipped.push(`${file}: not a PNG, JPEG or WebP`);
      continue;
    }
    const topicMatch = TOPIC_FILE.exec(file.slice(0, -ext.length));
    if (topicMatch?.[1]) {
      const result = await addTopicImage(join(inbox, file), topicMatch[1], today);
      if (typeof result === 'string') {
        skipped.push(`${file}: ${result}`);
        continue;
      }
      await mkdir(join(inbox, 'processed'), { recursive: true });
      await rename(join(inbox, file), join(inbox, 'processed', `${today}_${file}`));
      done.push(`✓ ${file} → apps/web/public/media/topics/${topicMatch[1]}.webp`);
      continue;
    }
    const m = FILE_NAME.exec(file.slice(0, -ext.length));
    const [, key, slot, upText] = m ?? [];
    if (!key || !slot) {
      skipped.push(`${file}: name must be <lesson>_<discover|deeper|review>${ext}`);
      continue;
    }
    const up = Number(upText ?? 0);
    if (up && slot !== 'discover') {
      skipped.push(`${file}: -up only applies to _discover`);
      continue;
    }
    // A published lesson takes the image; a lesson still in review keeps it in its draft,
    // and approving it carries the image into the library.
    const conceptPath = [
      join(repoRoot, 'content/lessons', key, 'concept.json'),
      join(repoRoot, 'content/drafts/lessons', key, 'concept.json'),
    ].find((path) => existsSync(path));
    if (!conceptPath) {
      skipped.push(`${file}: no lesson "${key}" in content/lessons/ or content/drafts/lessons/`);
      continue;
    }
    const concept = JSON.parse(await readFile(conceptPath, 'utf8')) as {
      id: string;
      media?: Partial<Record<MediaSlot, LessonImage>>;
    };
    if (mediaKey(concept.id) !== key) {
      skipped.push(`${file}: lesson folder "${key}" does not match its concept ID ${concept.id}`);
      continue;
    }
    const out = await processImage(await readFile(join(inbox, file)), slot as MediaSlot, up);
    const dir = join(repoRoot, 'apps/web/public/media', key);
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, `${slot}.webp`), out.full);
    await writeFile(join(dir, `${slot}-sm.webp`), out.small);

    // A new image needs its own origin and alt text: the old ones described another picture.
    concept.media = {
      ...concept.media,
      [slot]: {
        width: out.width,
        height: out.height,
        alt: {},
        origin: { kind: 'unknown' },
        accuracyReviewedBy: null,
        addedAt: today,
        hash: fileHash(out.full),
      } satisfies LessonImage,
    };
    await writeJson(conceptPath, concept);

    await mkdir(join(inbox, 'processed'), { recursive: true });
    await rename(join(inbox, file), join(inbox, 'processed', `${today}_${file}`));
    done.push(
      `✓ ${file} → apps/web/public/media/${key}/${slot}.webp (${out.width}×${out.height}, ${Math.round(out.small.length / 1024)} KB small)`,
    );
  }

  console.log(done.length ? done.join('\n') : 'No images to add.');
  if (skipped.length) console.log(`\nLeft in the folder:\n  ${skipped.join('\n  ')}`);
  if (done.length)
    console.log(
      '\nNext: fill in each new image\'s "origin" and "alt" (concept.json or topics.json); content:validate fails until you do.',
    );
}

await main();
