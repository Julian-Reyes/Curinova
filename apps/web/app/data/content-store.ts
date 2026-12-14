import Dexie, { type EntityTable } from 'dexie';
import { CONTENT_DB_NAME } from '../platform/storage-keys';
import type { ActiveContent, ContentStore } from './content-updates';

interface FileRow {
  name: string;
  data: unknown;
}
interface ActiveRow {
  key: 'active';
  value: ActiveContent;
}

/*
 * Content downloaded by the iPhone app (D35), apart from the learner's progress: losing
 * this database only means downloading again, so it never touches the "lumen" database.
 */
class ContentDB extends Dexie {
  files!: EntityTable<FileRow, 'name'>;
  meta!: EntityTable<ActiveRow, 'key'>;

  constructor(name: string) {
    super(name);
    this.version(1).stores({ files: 'name', meta: 'key' });
  }
}

/** The IndexedDB-backed store for downloaded content. */
export function indexedDbContentStore(name = CONTENT_DB_NAME): ContentStore {
  const db = new ContentDB(name);
  return {
    getActive: async () => (await db.meta.get('active'))?.value,
    setActive: async (active, files) => {
      const keep = new Set([
        active.manifest.index,
        active.manifest.media,
        ...Object.values(active.manifest.topics).flatMap((byLocale) => Object.values(byLocale)),
      ]);
      await db.transaction('rw', db.files, db.meta, async () => {
        await db.files.bulkPut([...files].map(([fileName, data]) => ({ name: fileName, data })));
        await db.meta.put({ key: 'active', value: active });
        const stale = (await db.files.toCollection().primaryKeys()).filter((k) => !keep.has(k));
        await db.files.bulkDelete(stale);
      });
    },
    file: async (fileName) => {
      const row = await db.files.get(fileName);
      if (!row) throw new Error(`downloaded content file ${fileName} is missing`);
      return row.data;
    },
    has: async (fileName) => (await db.files.get(fileName)) !== undefined,
    clear: async () => {
      await db.transaction('rw', db.files, db.meta, async () => {
        await db.files.clear();
        await db.meta.clear();
      });
    },
  };
}
