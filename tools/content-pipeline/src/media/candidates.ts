/*
 * Candidate pictures for a lesson's image slots (D32): the curator's other options, shown
 * under each slot on /_review with a "Use this one" button.
 *
 *   .media-candidates/<lesson>/candidates.json
 *   .media-candidates/<lesson>/<slot>-<n>.jpg   (also .jpeg, .png, .webp)
 *
 * The folder is git-ignored: candidates are full-size third-party originals, already
 * cropped to the slot's shape, and never enter the repository (only the processed WebP of
 * the one in use does). Each candidate carries its own credit and alt text, so using it
 * leaves nothing to fill in.
 */
import { readFile } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
import { ImageOriginSchema, LessonImageSchema, MEDIA_SLOTS, type MediaSlot } from '@lumen/domain';
import { z } from 'zod';

export const CANDIDATES_DIR = '.media-candidates';

/** `<slot>-<n>.<ext>`: the slot comes from the name, so a file can't land in another slot. */
export const CANDIDATE_FILE = new RegExp(
  `^(${MEDIA_SLOTS.join('|')})-([1-9][0-9]?)\\.(jpg|jpeg|png|webp)$`,
);
const KEY = /^[a-z0-9_]+$/;

const CandidateSchema = z.strictObject({
  file: z.string().regex(CANDIDATE_FILE, 'must be <slot>-<n>.jpg|jpeg|png|webp'),
  alt: LessonImageSchema.shape.alt,
  origin: ImageOriginSchema.refine((o) => o.kind !== 'unknown', 'a candidate needs its credit'),
  /** Optional curator's note shown with the option, e.g. "background darkened". */
  note: z.string().min(1).optional(),
});
export type Candidate = z.infer<typeof CandidateSchema>;

export const CandidatesFileSchema = z.strictObject({
  lesson: z.string().regex(KEY),
  slots: z.partialRecord(z.enum(MEDIA_SLOTS), z.array(CandidateSchema)),
});
export type CandidatesFile = z.infer<typeof CandidatesFileSchema>;

/** Absolute path of a lesson's candidate folder, or of one file in it (name checked). */
export function candidatePath(repoRoot: string, key: string, file?: string): string {
  if (!KEY.test(key)) throw new Error(`not a lesson folder name: "${key}"`);
  if (file !== undefined && !CANDIDATE_FILE.test(file))
    throw new Error(`not a candidate file name: "${file}"`);
  const root = resolve(repoRoot, CANDIDATES_DIR);
  const abs = resolve(root, key, file ?? '');
  if (!abs.startsWith(root + sep)) throw new Error(`refusing a path outside ${CANDIDATES_DIR}/`);
  return abs;
}

export function slotOf(file: string): MediaSlot {
  const slot = CANDIDATE_FILE.exec(file)?.[1];
  if (!slot) throw new Error(`not a candidate file name: "${file}"`);
  return slot as MediaSlot;
}

/**
 * A lesson's candidates, or null when it has none. A broken candidates.json throws, with
 * the reason, rather than silently hiding the options.
 */
export async function loadCandidates(
  repoRoot: string,
  key: string,
): Promise<CandidatesFile | null> {
  let raw: string;
  try {
    raw = await readFile(join(candidatePath(repoRoot, key), 'candidates.json'), 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
    throw error;
  }
  const parsed = CandidatesFileSchema.safeParse(JSON.parse(raw) as unknown);
  if (!parsed.success)
    throw new Error(
      `${CANDIDATES_DIR}/${key}/candidates.json: ${parsed.error.issues
        .map((i) => `${i.path.join('.')}: ${i.message}`)
        .join('; ')}`,
    );
  if (parsed.data.lesson !== key)
    throw new Error(
      `${CANDIDATES_DIR}/${key}/candidates.json names lesson "${parsed.data.lesson}"`,
    );
  for (const [slot, list] of Object.entries(parsed.data.slots))
    for (const c of list)
      if (slotOf(c.file) !== slot)
        throw new Error(
          `${CANDIDATES_DIR}/${key}/candidates.json: ${c.file} is listed under ${slot}`,
        );
  return parsed.data;
}

/** True when the slot's current image is this candidate (same credit and alt text). */
export function isInUse(
  current: { origin: unknown; alt: unknown } | undefined,
  candidate: Candidate,
): boolean {
  if (!current) return false;
  return (
    stable(current.origin) === stable(candidate.origin) &&
    stable(current.alt) === stable(candidate.alt)
  );
}

/** JSON with sorted keys, so key order never decides a match. */
function stable(value: unknown): string {
  return JSON.stringify(value, (_key, v: unknown) =>
    v && typeof v === 'object' && !Array.isArray(v)
      ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)))
      : v,
  );
}
