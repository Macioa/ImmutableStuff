/**
 * What the browser loads of the docs, one piece at a time: a docs page reads its own content from
 * the JSON its HTML carries (written by vite_doc_pages.ts), and a module list (a group's folders
 * or apps, or one folder's modules) is fetched from docs-data/<key>.json the first time a menu or
 * footer list opens.
 *
 * @module docs/doc_loader
 * @example
 * ```tsx
 * const { lists, load } = useDocLists("../../");
 * load("internal"); // fetches docs-data/internal.json once; lists.internal fills in
 * ```
 */
import { useState } from "react";

/** A docs page's own content and place, as its HTML carries it. */
export type PageData = {
  key: string;
  title: string;
  body?: string;
  href?: string;
  image?: { src: string; alt: string };
  content?: string;
  /** The page's section key, its title, and for a module page its group (internal or project). */
  section?: string;
  sectionTitle?: string;
  group?: string;
};

/** A list entry: a folder or app (with its first page and module count), or a module page. */
export type ListEntry = { key: string; title: string; first?: string; count?: number };

/** The id of the JSON script a docs page's HTML carries its data in. */
export const PAGE_DATA_ID = "doc-page-data";

export const readPageData = (): PageData | undefined => {
  const script = document.getElementById(PAGE_DATA_ID);
  return script?.textContent ? JSON.parse(script.textContent) : undefined;
};

/** Lists by key: an array once loaded, null while loading; absent until asked for. */
export const useDocLists = (root: string) => {
  const [lists, setLists] = useState<Record<string, ListEntry[] | null>>({}),
    load = (key: string) => {
      if (key in lists) return;
      setLists((prev) => ({ ...prev, [key]: null }));
      fetch(`${root}docs-data/${key}.json`)
        .then((response) => response.json())
        .then((list: ListEntry[]) => setLists((prev) => ({ ...prev, [key]: list })));
    };
  return { lists, load };
};
