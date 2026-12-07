/**
 * The site footer: every guide page as a plain link, grouped by section, then one muted Module
 * Docs column with Internal and Project Modules. Their folders and apps stay folded away and out
 * of the bundle: each list loads from docs-data/ the first time it is opened. Shown on the home
 * page and on every docs page.
 *
 * @module docs/DocFooter
 * @example
 * ```tsx
 * <DocFooter root="../../" />
 * ```
 */
import { DOC_SECTIONS, docUrl, isPending, MODULE_DOCS, MODULE_GROUPS, type OutlinePage } from "./sections";
import { useDocLists, type ListEntry } from "./doc_loader";
import "./docs.css";

// Pages not written yet show unlinked; plain links for readers and crawlers alike
const PageLink = ({ root, page }: { root: string; page: OutlinePage }) =>
  isPending(page) ? <span className="doc-pending">{page.title}</span> : <a href={docUrl(root, page.key)}>{page.title}</a>;

// One module group: its landing link, then its folders or apps, loaded when first opened
const ModuleGroup = ({
  root,
  group,
  list,
  load,
}: {
  root: string;
  group: string;
  list?: ListEntry[] | null;
  load: (key: string) => void;
}) => (
  <li>
    <PageLink root={root} page={{ key: group, title: MODULE_GROUPS[group] }} />
    <details onToggle={(event) => event.currentTarget.open && load(group)}>
      <summary>{group === "internal" ? "Folders" : "Apps"}</summary>
      <ul>
        {list ? (
          list.map(({ key, title, first }) => (
            <li key={key}>
              <a href={docUrl(root, first ?? key)}>{title}</a>
            </li>
          ))
        ) : (
          <li className="doc-pending">Loading…</li>
        )}
      </ul>
    </details>
  </li>
);

export const DocFooter = ({ root }: { root: string }) => {
  const { lists, load } = useDocLists(root);

  return (
    <footer className="doc-footer">
      <nav className="doc-index" aria-label="All documentation">
        {DOC_SECTIONS.map(({ key, title, pages }) => (
          <div key={key} className={key === MODULE_DOCS ? "doc-index-section doc-index-modules" : "doc-index-section"}>
            <h2>{title}</h2>
            <ul>
              {pages.map((page) =>
                MODULE_GROUPS[page.key] ? (
                  <ModuleGroup key={page.key} root={root} group={page.key} list={lists[page.key]} load={load} />
                ) : (
                  <li key={page.key}>
                    <PageLink root={root} page={page} />
                  </li>
                ),
              )}
            </ul>
          </div>
        ))}
      </nav>
    </footer>
  );
};
