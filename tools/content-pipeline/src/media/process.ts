/*
 * Turns a source picture into a lesson image (D15/P10, P14): the slot's size, WebP at
 * quality 80, plus a 2/3-size "-sm" file. Shared by `pnpm media:add` and the review tool's
 * "Use this one" for candidate pictures (D32), so both produce identical files.
 */
import { createHash } from 'node:crypto';
import { smallWidth, type MediaSlot } from '@lumen/domain';
import sharp from 'sharp';

export const QUALITY = 80;

/** Output size per slot; Discover keeps a taller source's own height. */
export const SIZE: Record<MediaSlot, { width: number; height: number }> = {
  discover: { width: 1024, height: 1820 },
  deeper: { width: 1200, height: 700 },
  review: { width: 1000, height: 562 },
  diagram: { width: 1200, height: 600 },
};

const INK = '8,7,10';

/** URL version for an image: the first 8 hex digits of its file's SHA-256. */
export const fileHash = (data: Buffer) =>
  createHash('sha256').update(data).digest('hex').slice(0, 8);

/** Cuts the part of an image that falls inside the canvas, for compositing at `top`. */
async function visible(image: Buffer, height: number, top: number, canvasHeight: number) {
  const from = Math.max(0, -top);
  const to = Math.min(height, canvasHeight - top);
  if (to <= from) return null;
  const input = await sharp(image)
    .extract({ left: 0, top: from, width: SIZE.discover.width, height: to - from })
    .toBuffer();
  return { input, top: Math.max(0, top), left: 0 };
}

/**
 * Discover: a source at least as tall as 9:16 is only resized. A shorter one (square, 4:5)
 * is fitted to the width near the top, with blurred, darkened mirrors of itself above and
 * below that fade into black where the text goes. `up` (percent) fits it with its top cut
 * off by that share instead, so a low subject clears the title.
 */
async function discover(source: Buffer, up: number): Promise<{ data: Buffer; height: number }> {
  const W = SIZE.discover.width;
  const meta = await sharp(source).metadata();
  const D = Math.round((meta.height * W) / meta.width);
  if (!up && D >= SIZE.discover.height) {
    return { data: await sharp(source).resize(W, D).toBuffer(), height: D };
  }
  const H = Math.max(SIZE.discover.height, up ? 0 : D);
  const main = await sharp(source).resize(W, D).toBuffer();
  const mirror = await sharp(main)
    .flip()
    .blur(14)
    .modulate({ brightness: 0.45, saturation: 1.1 })
    .toBuffer();
  const Y = up ? -Math.round((D * up) / 100) : Math.round(Math.min(200, (H - D) * 0.35));
  const B = Y + D;
  const T = Math.max(Y + 60, 260);
  const fade = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
      <defs>
        <linearGradient id="t" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="rgb(${INK})" stop-opacity="0.85"/>
          <stop offset="1" stop-color="rgb(${INK})" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="rgb(${INK})" stop-opacity="0"/>
          <stop offset="0.35" stop-color="rgb(${INK})" stop-opacity="0.55"/>
          <stop offset="1" stop-color="rgb(${INK})" stop-opacity="1"/>
        </linearGradient>
      </defs>
      <rect width="${W}" height="${T}" fill="url(#t)"/>
      <rect y="${B - 120}" width="${W}" height="600" fill="url(#b)"/>
      <rect y="${B + 480}" width="${W}" height="${Math.max(0, H - B - 480)}" fill="rgb(${INK})"/>
    </svg>`,
  );
  const layers = (
    await Promise.all([
      visible(mirror, D, Y - D, H),
      visible(mirror, D, B, H),
      visible(main, D, Y, H),
    ])
  ).filter((l) => l !== null);
  const data = await sharp({
    create: { width: W, height: H, channels: 3, background: `rgb(${INK})` },
  })
    .composite([...layers, { input: fade, top: 0, left: 0 }])
    .png()
    .toBuffer();
  return { data, height: H };
}

export async function processImage(source: Buffer, slot: MediaSlot, up: number) {
  const { width } = SIZE[slot];
  let full: Buffer;
  let height: number;
  if (slot === 'discover') {
    ({ data: full, height } = await discover(source, up));
  } else {
    height = SIZE[slot].height;
    full = await sharp(source)
      .resize(width, height, { fit: 'cover', position: 'centre' })
      .toBuffer();
  }
  const sw = smallWidth(width);
  const sh = Math.round((height * sw) / width);
  return {
    width,
    height,
    full: await sharp(full).webp({ quality: QUALITY }).toBuffer(),
    small: await sharp(full).resize(sw, sh).webp({ quality: QUALITY }).toBuffer(),
  };
}
