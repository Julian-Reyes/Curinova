import {
  CONTENT_DIR,
  ContentIndexSchema,
  ContentManifestSchema,
  MANIFEST_FILE,
  MediaFileSchema,
  TopicFileSchema,
  countWords,
  readingTimeSeconds,
  restoreMediaHashes,
  selectContent,
  topicFilesFor,
  type Cluster,
  type Concept,
  type ContentChannel,
  type ContentLibrary,
  type ContentManifest,
  type LessonVariant,
  type Locale,
  type QuizQuestion,
  type Source,
  type Topic,
} from '@lumen/domain';

/** Read-only, indexed view of the content bundle (the P0 StaticContentRepository, §9.7). */
export interface Library {
  channel: ContentChannel;
  /** The UI locale this library was loaded for (other-locale variants only as fallbacks). */
  locale: Locale;
  topics: Topic[];
  clusters: Cluster[];
  concepts: Concept[];
  topic(id: string): Topic | undefined;
  cluster(id: string): Cluster | undefined;
  concept(id: string): Concept | undefined;
  /** The variant in `locale`, or in the other locale when that is the only one. */
  variant(conceptId: string, locale: Locale): LessonVariant | undefined;
  questions(conceptId: string, locale: Locale): QuizQuestion[];
  /** Question in `locale` for a question group (reviews survive a language switch). */
  questionForGroup(questionGroupId: string, locale: Locale): QuizQuestion | undefined;
  sources(variant: LessonVariant): Source[];
  topicBySlug(slug: string, locale: Locale): Topic | undefined;
  clusterBySlug(slug: string, locale: Locale): Cluster | undefined;
  conceptsInCluster(clusterId: string): Concept[];
  clustersInTopic(topicId: string): Cluster[];
  conceptsInTopic(topicId: string): Concept[];
  readingSeconds(variant: LessonVariant): number;
  search(query: string, locale: Locale): Concept[];
  /** Lessons whose Discover photos are saved for offline use (D28). */
  starterPack: string[];
  /** The content files this library was loaded from (saved for offline use, D28). */
  files: string[];
}

/** Lowercase, accent-insensitive form used for search ("coração" matches "coracao"). */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

export function buildLibrary(
  raw: ContentLibrary,
  channel: ContentChannel,
  locale: Locale = 'pt-BR',
  bundle: { starterPack?: string[]; files?: string[] } = {},
): Library {
  const lib = selectContent(raw, channel);
  const topics = [...lib.topics].sort((a, b) => a.sortOrder - b.sortOrder);
  const topicsById = new Map(topics.map((t) => [t.id, t]));
  const clustersById = new Map(lib.clusters.map((c) => [c.id, c]));
  const conceptsById = new Map(lib.concepts.map((c) => [c.id, c]));
  const variants = new Map(lib.variants.map((v) => [`${v.conceptId}|${v.locale}`, v]));
  const questionsById = new Map(lib.questions.map((q) => [q.id, q]));
  const questionsByGroup = new Map(
    lib.questions.map((q) => [`${q.questionGroupId}|${q.locale}`, q]),
  );
  const sourcesById = new Map(lib.sources.map((s) => [s.id, s]));
  const order = (c: Concept) => {
    const cluster = clustersById.get(c.clusterId);
    return [
      topicsById.get(c.topicId)?.sortOrder ?? 0,
      cluster?.conceptIds.indexOf(c.id) ?? 0,
    ] as const;
  };
  const concepts = [...lib.concepts].sort((a, b) => {
    const [ta, ca] = order(a);
    const [tb, cb] = order(b);
    return ta - tb || ca - cb;
  });

  const variant = (conceptId: string, locale: Locale) =>
    variants.get(`${conceptId}|${locale}`) ??
    variants.get(`${conceptId}|${locale === 'pt-BR' ? 'en' : 'pt-BR'}`);

  const searchText = new Map<string, string>();
  const textFor = (c: Concept, locale: Locale) => {
    const key = `${c.id}|${locale}`;
    let value = searchText.get(key);
    if (value === undefined) {
      const v = variant(c.id, locale);
      const topic = topicsById.get(c.topicId);
      value = normalize([v?.title, v?.summary, v?.hook, topic?.name[locale], ...c.tags].join(' '));
      searchText.set(key, value);
    }
    return value;
  };

  return {
    channel,
    locale,
    topics,
    clusters: lib.clusters,
    concepts,
    topic: (id) => topicsById.get(id),
    cluster: (id) => clustersById.get(id),
    concept: (id) => conceptsById.get(id),
    variant,
    questions: (conceptId, locale) => {
      const v = variant(conceptId, locale);
      return (v?.quizIds ?? [])
        .map((id) => questionsById.get(id))
        .filter((q): q is QuizQuestion => q !== undefined);
    },
    questionForGroup: (group, locale) =>
      questionsByGroup.get(`${group}|${locale}`) ??
      questionsByGroup.get(`${group}|${locale === 'pt-BR' ? 'en' : 'pt-BR'}`),
    sources: (v) =>
      v.sourceIds.map((id) => sourcesById.get(id)).filter((s): s is Source => s !== undefined),
    topicBySlug: (slug, locale) =>
      topics.find((t) => t.slug[locale] === slug || t.slug.en === slug || t.slug['pt-BR'] === slug),
    clusterBySlug: (slug, locale) =>
      lib.clusters.find(
        (c) => c.slug[locale] === slug || c.slug.en === slug || c.slug['pt-BR'] === slug,
      ),
    conceptsInCluster: (clusterId) =>
      (clustersById.get(clusterId)?.conceptIds ?? [])
        .map((id) => conceptsById.get(id))
        .filter((c): c is Concept => c !== undefined),
    clustersInTopic: (topicId) => lib.clusters.filter((c) => c.topicId === topicId),
    conceptsInTopic: (topicId) => concepts.filter((c) => c.topicId === topicId),
    readingSeconds: (v) =>
      readingTimeSeconds(v.cardBlocks.reduce((n, b) => n + countWords(b.text, v.locale), 0)),
    search: (query, locale) => {
      const terms = normalize(query).split(/\s+/).filter(Boolean);
      if (terms.length === 0) return [];
      return concepts.filter((c) => {
        const text = textFor(c, locale);
        return terms.every((t) => text.includes(t));
      });
    },
    starterPack: (bundle.starterPack ?? []).filter((id) => conceptsById.has(id)),
    files: bundle.files ?? [],
  };
}

const cache = new Map<Locale, Promise<Library>>();

async function fetchJson(name: string, fresh = false): Promise<unknown> {
  const response = await fetch(`${CONTENT_DIR}/${name}`, fresh ? { cache: 'no-cache' } : {});
  if (!response.ok) throw new Error(`content file ${name}: HTTP ${String(response.status)}`);
  return response.json();
}

/**
 * The iPhone app's content (D35): its own files or newer downloaded ones. The literal test
 * (not NATIVE_APP) is what lets the bundler leave this out of the website.
 */
export function nativeContent(): Promise<typeof import('./native-content')> | null {
  return import.meta.env.LUMEN_PUBLIC_PLATFORM === 'ios' ? import('./native-content') : null;
}

/** The manifest to load and a reader for the files it names. */
async function contentFiles(): Promise<{
  manifest: ContentManifest;
  file: (name: string) => Promise<unknown>;
}> {
  const native = nativeContent();
  if (native) return (await native).nativeContentFiles();
  const manifest = ContentManifestSchema.parse(await fetchJson(MANIFEST_FILE, true));
  return { manifest, file: (name) => fetchJson(name) };
}

/**
 * Loads the content bundle for `locale` (D16): the manifest, then the index, the image
 * list and that locale's topic files, each cached by the service worker under its hashed
 * name, so only changed files are ever downloaded again. Cached per locale.
 */
export function loadLibrary(locale: Locale): Promise<Library> {
  let pending = cache.get(locale);
  if (!pending) {
    pending = (async () => {
      const { manifest, file } = await contentFiles();
      const [rawIndex, media] = await Promise.all([
        file(manifest.index).then((d) => ContentIndexSchema.parse(d)),
        file(manifest.media).then((d) => MediaFileSchema.parse(d)),
      ]);
      const index = restoreMediaHashes(rawIndex, media);
      const topicFiles = topicFilesFor(manifest, index, locale);
      const files = await Promise.all(
        topicFiles.map((name) => file(name).then((d) => TopicFileSchema.parse(d))),
      );
      const sources = new Map(files.flatMap((f) => f.sources).map((src) => [src.id, src]));
      const raw: ContentLibrary = {
        ...index,
        variants: files.flatMap((f) => f.variants),
        questions: files.flatMap((f) => f.questions),
        sources: [...sources.values()],
      };
      return buildLibrary(raw, manifest.channel, locale, {
        starterPack: manifest.starterPack?.[locale] ?? [],
        files: [MANIFEST_FILE, manifest.index, manifest.media, ...topicFiles],
      });
    })();
    // A failed load (e.g. offline before anything was cached) can be retried later.
    pending.catch(() => cache.delete(locale));
    cache.set(locale, pending);
  }
  return pending;
}
