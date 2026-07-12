import { getCollection, render } from 'astro:content';

export interface RenderedEntry {
  id: string;
  title: string;
  date: string;
  Content: any;
}

export interface UpdatesResult {
  entries: RenderedEntry[];
  total: number;
}

/**
 * Fetch and render updates from content collection.
 * @param limit — optional cap on number of entries (newest first)
 */
export async function getUpdates(limit?: number): Promise<UpdatesResult> {
  const all = await getCollection('updates');
  all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  const sliced = limit ? all.slice(0, limit) : all;

  const entries = await Promise.all(
    sliced.map(async (entry) => {
      const { Content } = await render(entry);
      return {
        id: entry.id,
        title: entry.data.title,
        date: entry.data.date.toISOString().slice(0, 10),
        Content,
      };
    })
  );

  return { entries, total: all.length };
}
