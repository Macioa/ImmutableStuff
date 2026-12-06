/**
 * Shows the docs page picked in the flyout as a panel: its text, or the generated module docs in
 * a frame for pages with an href.
 *
 * @module docs/DocViewer
 * @example
 * ```tsx
 * <DocViewer pageKey="what" onClose={() => setPage(null)} />
 * ```
 */
import { findPage } from "./sections";

export const DocViewer = ({ pageKey, onClose }: { pageKey: string; onClose: () => void }) => {
  const page = findPage(pageKey);
  if (!page) return null;

  return (
    <section className="panel doc-viewer">
      <header className="doc-viewer-header">
        <h2 className="panel-title">{page.title}</h2>
        <button type="button" className="doc-viewer-close" onClick={onClose} aria-label="Close">
          ×
        </button>
      </header>
      {page.href ? (
        <>
          <iframe className="doc-frame" src={page.href} title={page.title} />
          <a href={page.href} target="_blank" rel="noreferrer">
            Open in a new tab
          </a>
        </>
      ) : (
        <p>{page.body}</p>
      )}
    </section>
  );
};
