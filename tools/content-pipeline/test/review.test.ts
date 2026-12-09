import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import type { LessonVariant, QuizQuestion } from '@lumen/domain';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import {
  REVIEW_LOG,
  contentPath,
  loadLesson,
  loadQueue,
  medianMinutes,
  readLog,
  runAction,
  type ReviewContext,
} from '../src/review/review';
import type { ReviewAction, ReviewActionInput } from '../src/review/types';
import { loadTree } from '../src/validate/tree';
import { validateContent } from '../src/validate/validate';
import { asReal, validDocs } from './helpers';

type Json = Record<string, unknown>;
const NOW = new Date('2026-10-30T12:00:00Z');
const repoRootOfThisRepo = resolve(import.meta.dirname, '../../..');

/** A variant/quiz turned back into an unreviewed draft, as a writer session leaves it. */
function asDraft(path: string, data: unknown): unknown {
  if (/variant\.[^.]+\.json$/.test(path)) {
    const v = data as LessonVariant;
    return {
      ...v,
      contentLicense: 'pending',
      reviewStatus: 'draft',
      publicationStatus: 'draft',
      reviewedBy: null,
      reviewedAt: null,
      publishedAt: null,
      generation: { model: 'test-model', promptVersion: 'write-v1', runId: 'run_test' },
      claims: v.claims.map((c) => ({ ...c, humanVerdict: 'pending' })),
    };
  }
  if (/quiz\.[^.]+\.json$/.test(path))
    return (data as QuizQuestion[]).map((q) => ({ ...q, status: 'draft' }));
  return data;
}

async function writeDocs(root: string, docs: Record<string, unknown>) {
  for (const [path, data] of Object.entries(docs)) {
    const abs = join(root, path);
    await mkdir(dirname(abs), { recursive: true });
    await writeFile(abs, `${JSON.stringify(data, null, 2)}\n`);
  }
}

/**
 * A temporary repository: the library holds topics, sources and a published lesson a1 in
 * trail cluster_a; the drafts hold a new lesson a2 for the same trail (both locales).
 */
async function setup(): Promise<{ ctx: ReviewContext; root: string }> {
  const root = await mkdtemp(join(tmpdir(), 'lumen-review-'));
  const real = asReal(validDocs());
  const library: Record<string, unknown> = {};
  const drafts: Record<string, unknown> = {};
  for (const [path, data] of Object.entries(real)) {
    library[path] = data;
    if (path.startsWith('lessons/a1/')) {
      const draftPath = path.replace('lessons/a1/', 'lessons/a2/');
      const text = JSON.stringify(data)
        .replaceAll('a1', 'a2')
        .replaceAll('"clusterOrder":1', '"clusterOrder":2');
      drafts[draftPath] = asDraft(draftPath, JSON.parse(text));
    }
  }
  drafts['clusters/cluster_a.json'] = {
    ...(real['clusters/cluster_a.json'] as Json),
    conceptIds: ['concept_a1', 'concept_a2'],
    links: [{ clusterId: 'cluster_b', reason: { 'pt-BR': 'Real ligação', en: 'Real link' } }],
  };
  await writeDocs(join(root, 'content'), library);
  await writeDocs(join(root, 'content/drafts'), drafts);
  const snapshot = 'Intro. Real excerpt one and Real excerpt two appear here. The end.';
  return {
    root,
    ctx: { repoRoot: root, now: () => NOW, readSnapshot: () => Promise.resolve(snapshot) },
  };
}

const read = async (root: string, path: string) =>
  JSON.parse(await readFile(join(root, path), 'utf8')) as Json;
const act = (ctx: ReviewContext, a: ReviewActionInput) => runAction(ctx, { ms: 90_000, ...a });

async function approveAll(ctx: ReviewContext, key: string, locale: 'pt-BR' | 'en') {
  const lesson = await loadLesson(ctx, key);
  for (const c of lesson?.locales[locale]?.variant.claims ?? [])
    expect((await act(ctx, { type: 'approve-claim', key, locale, claimId: c.id })).ok).toBe(true);
  return act(ctx, { type: 'approve-locale', key, locale });
}

async function libraryErrors(root: string) {
  const tree = await loadTree(root, 'content', 'real');
  return validateContent([tree]).issues.filter((i) => i.severity === 'error');
}

describe('review queue and lesson', () => {
  it('lists trails and lessons with verdicts and per-locale state', async () => {
    const { ctx } = await setup();
    const queue = await loadQueue(ctx);
    const trail = queue.trails.find((t) => t.clusterId === 'cluster_a');
    expect(trail?.hasDraft).toBe(true);
    const lesson = trail?.lessons[0];
    expect(lesson).toMatchObject({ key: 'a2', conceptId: 'concept_a2', blockers: [] });
    expect(lesson?.locales['pt-BR']).toMatchObject({ state: 'waiting', claims: 1 });
    expect(queue.medianMinutes).toBeNull();
    expect(queue.targetMinutes).toBe(4);
  });

  it('blocks lessons with unsupported or unverified claims', async () => {
    const { ctx, root } = await setup();
    const path = 'content/drafts/lessons/a2/variant.en.json';
    const v = await read(root, path);
    (v.claims as Json[])[0]!.autoVerdict = 'unsupported';
    await writeFile(join(root, path), JSON.stringify(v));
    const lesson = (await loadQueue(ctx)).trails[0]?.lessons[0];
    expect(lesson?.blockers.join(' ')).toMatch(/en: 1 claim\(s\) judged unsupported/);
    const r = await act(ctx, { type: 'approve-locale', key: 'a2', locale: 'en' });
    expect(r.ok).toBe(false);
  });

  it('approves every open claim of a locale at once, leaving rejected and unsupported ones', async () => {
    const { ctx, root } = await setup();
    const path = 'content/drafts/lessons/a2/variant.en.json';
    const v = await read(root, path);
    const c1 = (v.claims as Json[])[0]!;
    await writeFile(
      join(root, path),
      JSON.stringify({
        ...v,
        claims: [
          c1,
          { ...c1, id: 'c2', humanVerdict: 'rejected' },
          { ...c1, id: 'c3', autoVerdict: 'unsupported' },
        ],
      }),
    );
    const r = await act(ctx, { type: 'approve-claims', key: 'a2', locale: 'en' });
    expect(r).toMatchObject({ ok: true, message: expect.stringMatching(/Approved 1 claim/) });
    expect(r.message).toMatch(/1 can't be approved/);
    const claims = (await read(root, path)).claims as Json[];
    expect(claims.map((c) => c.humanVerdict)).toEqual(['approved', 'rejected', 'pending']);
    expect((await readLog(root)).map((l) => l.action)).toEqual(['approve-claims']);
    // Nothing left to approve.
    expect((await act(ctx, { type: 'approve-claims', key: 'a2', locale: 'en' })).ok).toBe(false);
  });

  it('approve all claims, then approve the locale', async () => {
    const { ctx } = await setup();
    expect((await act(ctx, { type: 'approve-claims', key: 'a2', locale: 'pt-BR' })).ok).toBe(true);
    expect((await act(ctx, { type: 'approve-locale', key: 'a2', locale: 'pt-BR' })).ok).toBe(true);
  });

  it('approves all text in both locales at once, leaving the pictures unchecked', async () => {
    const { ctx, root } = await setup();
    const r = await act(ctx, { type: 'approve-text', key: 'a2' });
    expect(r).toMatchObject({ ok: true, message: expect.stringMatching(/pt-BR and en/) });
    expect(r.message).toMatch(/Pictures still need their own check/);
    for (const l of ['pt-BR', 'en'])
      expect(await read(root, `content/lessons/a2/variant.${l}.json`)).toMatchObject({
        reviewStatus: 'reviewed',
      });
    expect(existsSync(join(root, 'content/drafts/lessons/a2'))).toBe(false);
    expect((await readLog(root)).map((l) => [l.action, l.locale])).toEqual([
      ['approve-claims', 'pt-BR'],
      ['approve-claims', 'en'],
      ['approve-locale', 'pt-BR'],
      ['approve-locale', 'en'],
    ]);
    expect(await libraryErrors(root)).toEqual([]);
    // Nothing left.
    expect((await act(ctx, { type: 'approve-text', key: 'a2' })).ok).toBe(false);
  });

  it('approves no text at all when one claim needs a decision', async () => {
    const { ctx, root } = await setup();
    const path = 'content/drafts/lessons/a2/variant.en.json';
    const v = await read(root, path);
    (v.claims as Json[])[0]!.humanVerdict = 'rejected';
    await writeFile(join(root, path), JSON.stringify(v));
    const r = await act(ctx, { type: 'approve-text', key: 'a2' });
    expect(r).toMatchObject({ ok: false, message: expect.stringMatching(/c1 \(en, rejected\)/) });
    const pt = await read(root, 'content/drafts/lessons/a2/variant.pt-BR.json');
    expect((pt.claims as Json[]).every((c) => c.humanVerdict === 'pending')).toBe(true);
    expect(existsSync(join(root, 'content/lessons/a2'))).toBe(false);
    expect(await readLog(root)).toEqual([]);
  });

  it('shows each excerpt with the snapshot text around it, or says the snapshot is missing', async () => {
    const { ctx } = await setup();
    const lesson = await loadLesson(ctx, 'a2');
    const support = lesson?.locales.en?.support.c1 ?? [];
    expect(support[0]?.context).toEqual({
      kind: 'found',
      before: 'Intro. ',
      match: 'Real excerpt one',
      after: ' and Real excerpt two appear here. The end.',
    });
    expect(support[0]?.source?.publisher).toBe('Real Publisher One');
    // The trail-mate in the library comes along for the preview.
    expect(lesson?.neighbors.concepts.map((c) => c.id)).toEqual(['concept_a1']);
    expect(lesson?.neighbors.variants).toHaveLength(2);
    const missing = await loadLesson({ ...ctx, readSnapshot: () => Promise.resolve(null) }, 'a2');
    expect(missing?.locales.en?.support.c1?.[0]?.context).toEqual({ kind: 'missing' });
  });
});

describe('review actions', () => {
  it('approving a locale writes the reviewed variant, quiz, concept and trail', async () => {
    const { ctx, root } = await setup();
    const early = await act(ctx, { type: 'approve-locale', key: 'a2', locale: 'pt-BR' });
    expect(early).toMatchObject({ ok: false, message: expect.stringMatching(/c1 still open/) });

    expect((await approveAll(ctx, 'a2', 'pt-BR')).ok).toBe(true);
    const v = await read(root, 'content/lessons/a2/variant.pt-BR.json');
    expect(v).toMatchObject({
      reviewStatus: 'reviewed',
      publicationStatus: 'draft',
      reviewedBy: 'Julian',
      reviewedAt: NOW.toISOString(),
      updatedAt: NOW.toISOString(),
      contentLicense: 'all-rights-reserved',
    });
    const quiz = (await read(root, 'content/lessons/a2/quiz.pt-BR.json')) as unknown as Json[];
    expect(quiz.every((q) => q.status === 'reviewed')).toBe(true);
    // Only the approved locale is in the library yet, so the concept lists only it.
    expect((await read(root, 'content/lessons/a2/concept.json')).variants).toEqual(['pt-BR']);
    expect(existsSync(join(root, 'content/drafts/lessons/a2/variant.en.json'))).toBe(true);
    // Trail: concepts in the library only; links only to trails in the library.
    const cluster = await read(root, 'content/clusters/cluster_a.json');
    expect(cluster.conceptIds).toEqual(['concept_a1', 'concept_a2']);
    expect(cluster.links).toEqual([]);
    expect(existsSync(join(root, 'content/drafts/clusters/cluster_a.json'))).toBe(true);
    expect((await loadQueue(ctx)).trails[0]?.lessons[0]?.locales['pt-BR']?.state).toBe('approved');

    expect((await approveAll(ctx, 'a2', 'en')).ok).toBe(true);
    expect(existsSync(join(root, 'content/drafts/lessons/a2'))).toBe(false);
    expect(existsSync(join(root, 'content/drafts/clusters/cluster_a.json'))).toBe(false);
    expect((await read(root, 'content/lessons/a2/concept.json')).variants).toEqual(['pt-BR', 'en']);
    expect(await libraryErrors(root)).toEqual([]);
  });

  it('holds back a link to a lesson not in the library yet, and restores it once that lesson is approved', async () => {
    const { ctx, root } = await setup();
    // A second draft lesson a3; a2 and a3 link to each other.
    const reason = { 'pt-BR': 'Real ligação', en: 'Real link' };
    const dir = 'content/drafts/lessons';
    for (const name of await readdir(join(root, dir, 'a2'))) {
      const text = (await readFile(join(root, dir, 'a2', name), 'utf8'))
        .replaceAll('a2', 'a3')
        .replaceAll('"clusterOrder": 2', '"clusterOrder": 3');
      await mkdir(join(root, dir, 'a3'), { recursive: true });
      await writeFile(join(root, dir, 'a3', name), text);
    }
    for (const [from, to] of [
      ['a2', 'a3'],
      ['a3', 'a2'],
    ]) {
      const path = `${dir}/${from!}/concept.json`;
      const concept = await read(root, path);
      concept.related = [{ conceptId: `concept_${to!}`, type: 'related', reason }];
      await writeFile(join(root, path), JSON.stringify(concept));
    }
    const clusterPath = 'content/drafts/clusters/cluster_a.json';
    const cluster = await read(root, clusterPath);
    await writeFile(
      join(root, clusterPath),
      JSON.stringify({ ...cluster, conceptIds: ['concept_a1', 'concept_a2', 'concept_a3'] }),
    );

    // a2 approved first: the library copy can't hold the link to a3 yet.
    expect((await approveAll(ctx, 'a2', 'pt-BR')).ok).toBe(true);
    const done = await approveAll(ctx, 'a2', 'en');
    expect(done).toMatchObject({ ok: true, message: 'Approved en into the library.' });
    expect((await read(root, 'content/lessons/a2/concept.json')).related).toEqual([]);
    // The draft concept keeps the link, and the queue says what a2 is waiting for.
    expect((await read(root, `${dir}/a2/concept.json`)).related).toHaveLength(1);
    const waiting = (await loadQueue(ctx)).trails[0]?.lessons.find((l) => l.key === 'a2');
    expect(waiting?.waitingFor).toEqual(['concept_a3']);
    expect(await libraryErrors(root)).toEqual([]);

    // Approving a3 brings it into the library: a2's link is restored and both drafts leave.
    expect((await approveAll(ctx, 'a3', 'pt-BR')).ok).toBe(true);
    expect((await approveAll(ctx, 'a3', 'en')).ok).toBe(true);
    expect((await read(root, 'content/lessons/a2/concept.json')).related).toEqual([
      { conceptId: 'concept_a3', type: 'related', reason },
    ]);
    expect((await read(root, 'content/lessons/a3/concept.json')).related).toEqual([
      { conceptId: 'concept_a2', type: 'related', reason },
    ]);
    expect(existsSync(join(root, dir, 'a2'))).toBe(false);
    expect(existsSync(join(root, dir, 'a3'))).toBe(false);
    expect(existsSync(join(root, clusterPath))).toBe(false);
    expect(await libraryErrors(root)).toEqual([]);
  });

  it('a lesson added before library lessons moves them down the trail', async () => {
    const { ctx, root } = await setup();
    // The new lesson a2 goes first in the trail, ahead of the library's a1.
    const clusterPath = 'content/drafts/clusters/cluster_a.json';
    const cluster = await read(root, clusterPath);
    await writeFile(
      join(root, clusterPath),
      JSON.stringify({ ...cluster, conceptIds: ['concept_a2', 'concept_a1'] }),
    );
    const conceptPath = 'content/drafts/lessons/a2/concept.json';
    await writeFile(
      join(root, conceptPath),
      JSON.stringify({ ...(await read(root, conceptPath)), clusterOrder: 1 }),
    );
    expect((await approveAll(ctx, 'a2', 'en')).ok).toBe(true);
    expect(await read(root, 'content/clusters/cluster_a.json')).toMatchObject({
      conceptIds: ['concept_a2', 'concept_a1'],
    });
    expect(await read(root, 'content/lessons/a1/concept.json')).toMatchObject({ clusterOrder: 2 });
    expect(await libraryErrors(root)).toEqual([]);
  });

  it('keeps the library trail order of an approved lesson still waiting in drafts when another trail is approved', async () => {
    const { ctx, root } = await setup();
    const reason = { 'pt-BR': 'Real ligação', en: 'Real link' };
    const dir = 'content/drafts/lessons';
    // Draft lessons a3 (second in the trail) and b1 (a new trail, cluster_b); a2 moves to third.
    const copy = async (to: string, swaps: [string, string][]) => {
      for (const name of await readdir(join(root, dir, 'a2'))) {
        let text = await readFile(join(root, dir, 'a2', name), 'utf8');
        for (const [a, b] of swaps) text = text.replaceAll(a, b);
        await mkdir(join(root, dir, to), { recursive: true });
        await writeFile(join(root, dir, to, name), text);
      }
    };
    await copy('a3', [['a2', 'a3']]);
    await copy('b1', [
      ['a2', 'b1'],
      ['cluster_a', 'cluster_b'],
      ['"clusterOrder": 2', '"clusterOrder": 1'],
    ]);
    const a2Path = `${dir}/a2/concept.json`;
    await writeFile(
      join(root, a2Path),
      JSON.stringify({
        ...(await read(root, a2Path)),
        clusterOrder: 3,
        related: [{ conceptId: 'concept_a3', type: 'related', reason }],
      }),
    );
    const clusterPath = 'content/drafts/clusters/cluster_a.json';
    const cluster = await read(root, clusterPath);
    await writeFile(
      join(root, clusterPath),
      JSON.stringify({ ...cluster, conceptIds: ['concept_a1', 'concept_a3', 'concept_a2'] }),
    );
    await writeFile(
      join(root, 'content/drafts/clusters/cluster_b.json'),
      JSON.stringify({
        ...cluster,
        id: 'cluster_b',
        slug: { 'pt-BR': 'trilha-b', en: 'trail-b' },
        conceptIds: ['concept_b1'],
        links: [],
      }),
    );

    // a2 enters the library second in its trail; its draft waits for a3.
    expect((await approveAll(ctx, 'a2', 'pt-BR')).ok).toBe(true);
    expect((await approveAll(ctx, 'a2', 'en')).ok).toBe(true);
    expect(existsSync(join(root, dir, 'a2'))).toBe(true);
    expect(await read(root, 'content/lessons/a2/concept.json')).toMatchObject({ clusterOrder: 2 });

    // Approving a lesson of another trail leaves a2's library position alone.
    expect((await approveAll(ctx, 'b1', 'pt-BR')).ok).toBe(true);
    expect(await read(root, 'content/lessons/a2/concept.json')).toMatchObject({ clusterOrder: 2 });
    expect(await libraryErrors(root)).toEqual([]);
  });

  it('lets a waiting lesson leave drafts while an earlier lesson of its trail is still drafted', async () => {
    const { ctx, root } = await setup();
    const reason = { 'pt-BR': 'Real ligação', en: 'Real link' };
    const dir = 'content/drafts/lessons';
    // Draft trail a1 (library), a4 (stays a draft), a2, a3; a2 and a3 link to each other.
    for (const [to, order] of [
      ['a4', 2],
      ['a3', 4],
    ] as const) {
      for (const name of await readdir(join(root, dir, 'a2'))) {
        const text = (await readFile(join(root, dir, 'a2', name), 'utf8'))
          .replaceAll('a2', to)
          .replaceAll('"clusterOrder": 2', `"clusterOrder": ${String(order)}`);
        await mkdir(join(root, dir, to), { recursive: true });
        await writeFile(join(root, dir, to, name), text);
      }
    }
    for (const [from, to, order] of [
      ['a2', 'a3', 3],
      ['a3', 'a2', 4],
    ] as const) {
      const path = `${dir}/${from}/concept.json`;
      const concept = await read(root, path);
      concept.clusterOrder = order;
      concept.related = [{ conceptId: `concept_${to}`, type: 'related', reason }];
      await writeFile(join(root, path), JSON.stringify(concept));
    }
    const clusterPath = 'content/drafts/clusters/cluster_a.json';
    const cluster = await read(root, clusterPath);
    await writeFile(
      join(root, clusterPath),
      JSON.stringify({
        ...cluster,
        conceptIds: ['concept_a1', 'concept_a4', 'concept_a2', 'concept_a3'],
      }),
    );

    for (const key of ['a2', 'a3'])
      for (const locale of ['pt-BR', 'en'] as const)
        expect((await approveAll(ctx, key, locale)).ok).toBe(true);
    // a2 and a3 are in the library (2nd and 3rd); a4 is still a draft ahead of them.
    expect(existsSync(join(root, dir, 'a2'))).toBe(false);
    expect(existsSync(join(root, dir, 'a4'))).toBe(true);
    expect(await read(root, 'content/lessons/a2/concept.json')).toMatchObject({ clusterOrder: 2 });
    expect(await libraryErrors(root)).toEqual([]);
  });

  it('writes nothing when a change would break validation', async () => {
    const { ctx, root } = await setup();
    const path = 'content/drafts/lessons/a2/variant.en.json';
    const before = await readFile(join(root, path), 'utf8');
    const r = await act(ctx, {
      type: 'edit',
      key: 'a2',
      locale: 'en',
      edit: { cardBlocks: { 0: 'Far too short.' } },
    });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.issues.map((i) => i.code)).toContain('card-words');
    expect(await readFile(join(root, path), 'utf8')).toBe(before);
    expect(await readLog(root)).toEqual([]);
  });

  it('editing marks the touched claims "edited" and sends the variant back for approval', async () => {
    const { ctx, root } = await setup();
    expect((await approveAll(ctx, 'a2', 'en')).ok).toBe(true);
    const r = await act(ctx, {
      type: 'edit',
      key: 'a2',
      locale: 'en',
      edit: {
        claims: { c1: 'Real claim, reworded' },
        questions: { q_a2_1__en: { prompt: 'Real: a clearer prompt?' } },
      },
    });
    expect(r).toMatchObject({ ok: true, message: 'Saved. Claims marked edited: c1.' });
    const v = (await read(root, 'content/drafts/lessons/a2/variant.en.json')) as LessonVariant;
    expect(v.claims[0]).toMatchObject({ text: 'Real claim, reworded', humanVerdict: 'edited' });
    expect(v.reviewStatus).toBe('draft');
    const quiz = (await read(root, 'content/drafts/lessons/a2/quiz.en.json')) as unknown as Json[];
    expect(quiz[0]?.prompt).toBe('Real: a clearer prompt?');
    // IDs and excerpts can't be edited: unknown fields are refused.
    const bad = await act(ctx, {
      type: 'edit',
      key: 'a2',
      locale: 'en',
      edit: { claims: { c9: 'x' } },
    });
    expect(bad).toMatchObject({ ok: false, message: 'no claim c9' });
  });

  it('rejecting needs a note, keeps the draft and writes the note and a log line', async () => {
    const { ctx, root } = await setup();
    expect(
      (await act(ctx, { type: 'reject', key: 'a2', locale: 'en', claimId: 'c1', note: ' ' })).ok,
    ).toBe(false);
    const r = await act(ctx, {
      type: 'reject',
      key: 'a2',
      locale: 'en',
      claimId: 'c1',
      note: 'The excerpt does not say this.',
    });
    expect(r.ok).toBe(true);
    const v = (await read(root, 'content/drafts/lessons/a2/variant.en.json')) as LessonVariant;
    expect(v.reviewStatus).toBe('rejected');
    expect(v.claims[0]?.humanVerdict).toBe('rejected');
    const notes = await readFile(
      join(root, 'content/drafts/review/2026-10-30-cluster_a.md'),
      'utf8',
    );
    expect(notes).toContain('## a2 · en · claim c1');
    expect(notes).toContain('The excerpt does not say this.');
    expect(await readLog(root)).toEqual([
      {
        at: NOW.toISOString(),
        reviewer: 'Julian',
        conceptId: 'concept_a2',
        locale: 'en',
        action: 'reject',
        claimId: 'c1',
        note: 'The excerpt does not say this.',
        ms: 90_000,
      },
    ]);
    expect((await loadQueue(ctx)).trails[0]?.lessons[0]?.locales.en?.state).toBe('rejected');
  });

  it('logs every action, and notes show on the lesson', async () => {
    const { ctx, root } = await setup();
    await act(ctx, { type: 'note', key: 'a2', locale: null, claimId: null, note: 'Check later.' });
    await approveAll(ctx, 'a2', 'en');
    const log = await readLog(root);
    expect(log.map((l) => l.action)).toEqual(['note', 'approve-claim', 'approve-locale']);
    expect((await loadLesson(ctx, 'a2'))?.notes.map((n) => n.note)).toEqual(['Check later.']);
    expect((await loadQueue(ctx)).medianMinutes).toBe(1.5);
  });

  it('publishes both locales together, only once both are reviewed and licensed', async () => {
    const { ctx, root } = await setup();
    await approveAll(ctx, 'a2', 'pt-BR');
    const early = await act(ctx, { type: 'publish', key: 'a2' });
    expect(early.ok).toBe(false);
    expect(early.message).toMatch(/has drafts waiting for review/);
    expect(early.message).toMatch(/en: no variant in the library/);

    await approveAll(ctx, 'a2', 'en');
    // A reviewed variant whose license is still pending (e.g. edited by hand) is refused.
    const path = 'content/lessons/a2/variant.en.json';
    const v = await read(root, path);
    await writeFile(join(root, path), JSON.stringify({ ...v, contentLicense: 'pending' }));
    const pending = await act(ctx, { type: 'publish', key: 'a2' });
    expect(pending.message).toMatch(/en: license is still "pending"/);
    await writeFile(join(root, path), JSON.stringify(v));

    expect((await loadQueue(ctx)).ready.map((r) => [r.key, r.blockers])).toEqual([['a2', []]]);
    expect((await act(ctx, { type: 'publish', key: 'a2' })).ok).toBe(true);
    for (const l of ['pt-BR', 'en'])
      expect(await read(root, `content/lessons/a2/variant.${l}.json`)).toMatchObject({
        publicationStatus: 'published',
        publishedAt: NOW.toISOString(),
      });
    expect(await libraryErrors(root)).toEqual([]);
    expect((await loadQueue(ctx)).ready).toEqual([]);
  });
});

describe('image accuracy check', () => {
  const image = (over: Json = {}) => ({
    width: 1200,
    height: 700,
    alt: { 'pt-BR': 'Real imagem', en: 'Real picture' },
    origin: { kind: 'owned', creator: 'Real Creator' },
    accuracyReviewedBy: null,
    addedAt: '2026-11-04',
    hash: '0123abcd',
    ...over,
  });
  const draftConcept = 'content/drafts/lessons/a2/concept.json';

  it('marks every unchecked image of a lesson, once each has a credit and alt text', async () => {
    const { ctx, root } = await setup();
    const concept = await read(root, draftConcept);
    await writeDocs(root, {
      [draftConcept]: {
        ...concept,
        media: { deeper: image({ origin: { kind: 'unknown' } }), review: image() },
      },
    });
    const early = await act(ctx, { type: 'check-images', key: 'a2' });
    expect(early.ok).toBe(false);
    expect(early.message).toMatch(/deeper: no credit/);

    await writeDocs(root, {
      [draftConcept]: { ...concept, media: { deeper: image(), review: image() } },
    });
    const done = await act(ctx, { type: 'check-images', key: 'a2' });
    expect(done).toMatchObject({ ok: true, message: 'Images checked: deeper, review.' });
    const media = (await read(root, draftConcept)).media as Record<string, Json>;
    expect(media.deeper?.accuracyReviewedBy).toBe('Julian');
    expect(media.review?.accuracyReviewedBy).toBe('Julian');
    expect((await readLog(root)).map((l) => l.action)).toEqual(['check-images']);
    expect((await act(ctx, { type: 'check-images', key: 'a2' })).message).toMatch(
      /no unchecked images/,
    );
  });

  it('holds back publishing until the images are checked', async () => {
    const { ctx, root } = await setup();
    const concept = await read(root, draftConcept);
    await writeDocs(root, { [draftConcept]: { ...concept, media: { review: image() } } });
    await approveAll(ctx, 'a2', 'pt-BR');
    await approveAll(ctx, 'a2', 'en');
    expect((await loadQueue(ctx)).ready.map((r) => [r.key, r.blockers])).toEqual([
      ['a2', ['images not checked yet: review']],
    ]);
    expect((await act(ctx, { type: 'publish', key: 'a2' })).message).toMatch(
      /images not checked yet/,
    );
    expect((await act(ctx, { type: 'check-images', key: 'a2' })).ok).toBe(true);
    expect(
      ((await read(root, 'content/lessons/a2/concept.json')).media as Record<string, Json>).review
        ?.accuracyReviewedBy,
    ).toBe('Julian');
    expect((await act(ctx, { type: 'publish', key: 'a2' })).ok).toBe(true);
  });

  it('lists a published lesson given a new picture, and checks it there', async () => {
    const { ctx, root } = await setup();
    await approveAll(ctx, 'a2', 'pt-BR');
    await approveAll(ctx, 'a2', 'en');
    expect((await act(ctx, { type: 'publish', key: 'a2' })).ok).toBe(true);
    expect((await loadQueue(ctx)).imagesToCheck).toEqual([]);

    const libraryConcept = 'content/lessons/a2/concept.json';
    const concept = await read(root, libraryConcept);
    await writeDocs(root, { [libraryConcept]: { ...concept, media: { diagram: image() } } });
    expect((await loadQueue(ctx)).imagesToCheck.map((r) => r.key)).toEqual(['a2']);
    expect(await loadLesson(ctx, 'a2')).toMatchObject({ blockers: [] });

    expect(await act(ctx, { type: 'check-images', key: 'a2' })).toMatchObject({
      ok: true,
      message: 'Images checked: diagram.',
    });
    expect((await loadQueue(ctx)).imagesToCheck).toEqual([]);
    expect(await libraryErrors(root)).toEqual([]);
  });
});

describe('candidate pictures (D32)', () => {
  const draftConcept = 'content/drafts/lessons/a2/concept.json';
  const candidate = (file: string, n: number) => ({
    file,
    alt: { 'pt-BR': `Real opção ${String(n)}`, en: `Real option ${String(n)}` },
    origin: {
      kind: 'licensed',
      creator: `Real Photographer ${String(n)}`,
      platform: 'Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      sourceUrl: `https://commons.wikimedia.org/wiki/File:Real_${String(n)}.jpg`,
    },
  });
  async function withCandidates(root: string, slots: Json) {
    const dir = join(root, '.media-candidates/a2');
    await mkdir(dir, { recursive: true });
    for (const file of ['deeper-1.png', 'deeper-2.png'])
      await sharp({ create: { width: 240, height: 140, channels: 3, background: '#a34' } })
        .png()
        .toFile(join(dir, file));
    await writeFile(join(dir, 'candidates.json'), JSON.stringify({ lesson: 'a2', slots }));
  }

  it("lists a slot's candidates and swaps one in, processed with its credit and alt text", async () => {
    const { ctx, root } = await setup();
    await withCandidates(root, {
      deeper: [candidate('deeper-1.png', 1), candidate('deeper-2.png', 2)],
    });
    const before = await loadLesson(ctx, 'a2');
    expect(before?.candidatesError).toBeNull();
    expect(before?.candidates.deeper?.map((c) => [c.file, c.inUse])).toEqual([
      ['deeper-1.png', false],
      ['deeper-2.png', false],
    ]);

    expect(await act(ctx, { type: 'use-candidate', key: 'a2', file: 'deeper-2.png' })).toEqual({
      ok: true,
      message: 'Now using deeper-2.png as the deeper picture.',
    });
    const deeper = ((await read(root, draftConcept)).media as Record<string, Json>).deeper;
    expect(deeper).toMatchObject({
      width: 1200,
      height: 700,
      alt: candidate('deeper-2.png', 2).alt,
      origin: candidate('deeper-2.png', 2).origin,
      accuracyReviewedBy: null,
      addedAt: '2026-10-30',
    });
    const webp = join(root, 'apps/web/public/media/a2/deeper.webp');
    expect(await sharp(webp).metadata()).toMatchObject({
      format: 'webp',
      width: 1200,
      height: 700,
    });
    expect(existsSync(join(root, 'apps/web/public/media/a2/deeper-sm.webp'))).toBe(true);
    expect((await loadLesson(ctx, 'a2'))?.candidates.deeper?.map((c) => c.inUse)).toEqual([
      false,
      true,
    ]);
    expect((await readLog(root)).map((l) => [l.action, l.note])).toEqual([
      ['use-candidate', 'deeper-2.png'],
    ]);

    expect(
      (await act(ctx, { type: 'use-candidate', key: 'a2', file: 'deeper-2.png' })).message,
    ).toMatch(/already the deeper picture/);
    expect((await act(ctx, { type: 'use-candidate', key: 'a2', file: 'deeper-1.png' })).ok).toBe(
      true,
    );
  });

  it('refuses unknown or oddly named files, and reports a broken candidates.json', async () => {
    const { ctx, root } = await setup();
    await withCandidates(root, { deeper: [candidate('deeper-1.png', 1)] });
    expect(
      (await act(ctx, { type: 'use-candidate', key: 'a2', file: 'deeper-3.png' })).message,
    ).toMatch(/no candidate deeper-3.png/);
    expect(
      (await act(ctx, { type: 'use-candidate', key: 'a2', file: '../../concept.json' })).message,
    ).toMatch(/not a candidate file name/);
    expect(existsSync(join(root, 'apps/web/public/media'))).toBe(false);

    await withCandidates(root, { review: [candidate('deeper-1.png', 1)] });
    const lesson = await loadLesson(ctx, 'a2');
    expect(lesson?.candidates).toEqual({});
    expect(lesson?.candidatesError).toMatch(/deeper-1.png is listed under review/);
  });
});

describe('review safety', () => {
  it('refuses paths outside content/ and odd lesson keys', async () => {
    const { ctx } = await setup();
    expect(() => contentPath('/repo', 'content/lessons/a/variant.en.json')).not.toThrow();
    expect(() => contentPath('/repo', 'content/../package.json')).toThrow(/outside content/);
    expect(() => contentPath('/repo', '/etc/passwd')).toThrow(/outside content/);
    await expect(loadLesson(ctx, '../../etc')).rejects.toThrow(/not a lesson folder/);
    await expect(act(ctx, { type: 'publish', key: 'a2/../../x' })).rejects.toThrow();
  });

  it('computes the median review time per variant', () => {
    const line = (ms: number, action: ReviewAction['type'] = 'approve-locale') => ({
      at: '',
      reviewer: 'Julian',
      conceptId: 'concept_x',
      locale: 'en' as const,
      action,
      claimId: null,
      note: null,
      ms,
    });
    expect(medianMinutes([line(60_000), line(180_000), line(5, 'approve-claim')])).toEqual({
      median: 2,
      count: 2,
    });
  });
});

describe('dry run: a fixture trail from drafts to published', () => {
  it('reviews every lesson of a trail and the library stays valid', async () => {
    const root = await mkdtemp(join(tmpdir(), 'lumen-review-dry-'));
    const fixtures = await loadTree(repoRootOfThisRepo, 'content/fixtures', 'fixtures');
    const docs = Object.fromEntries(
      fixtures.files.map((f) => [f.path.slice('content/fixtures/'.length), f.data]),
    );
    const real = asReal(docs);
    const library: Record<string, unknown> = {};
    const drafts: Record<string, unknown> = {};
    const excerpts: string[] = [];
    for (const [path, data] of Object.entries(real)) {
      if (path === 'topics.json' || path.startsWith('sources/')) library[path] = data;
      else if (path === 'clusters/cluster_a.json') drafts[path] = data;
      else if (/^lessons\/a\d\//.test(path)) {
        drafts[path] = asDraft(path, data);
        if (path.includes('variant.'))
          for (const c of (data as LessonVariant).claims)
            for (const s of c.support) excerpts.push(s.excerpt);
      }
    }
    await writeDocs(join(root, 'content'), library);
    await writeDocs(join(root, 'content/drafts'), drafts);
    const ctx: ReviewContext = {
      repoRoot: root,
      now: () => NOW,
      readSnapshot: () => Promise.resolve(excerpts.join(' ')),
    };

    const queue = await loadQueue(ctx);
    const keys = queue.trails[0]?.lessons.map((l) => l.key) ?? [];
    expect(keys).toEqual(['a1', 'a2', 'a3', 'a4']);
    expect(queue.trails[0]?.lessons.every((l) => l.blockers.length === 0)).toBe(true);
    for (const key of keys)
      for (const locale of ['pt-BR', 'en'] as const) {
        const r = await approveAll(ctx, key, locale);
        expect(r, `${key} ${locale}: ${JSON.stringify(r)}`).toMatchObject({ ok: true });
      }
    expect(await readdir(join(root, 'content/drafts/lessons'))).toEqual([]);
    expect(existsSync(join(root, 'content/drafts/clusters/cluster_a.json'))).toBe(false);
    expect(await libraryErrors(root)).toEqual([]);

    for (const key of keys) expect((await act(ctx, { type: 'publish', key })).ok).toBe(true);
    expect(await libraryErrors(root)).toEqual([]);
    expect((await read(root, 'content/clusters/cluster_a.json')).conceptIds).toEqual([
      'concept_a1',
      'concept_a2',
      'concept_a3',
      'concept_a4',
    ]);
    expect((await readLog(root)).filter((l) => l.action === 'publish')).toHaveLength(4);
    expect(existsSync(join(root, REVIEW_LOG))).toBe(true);
  });
});
