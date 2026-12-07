/**
 * The site footer: every docs page as a plain link, grouped by section, in a compact grid that
 * fits as many columns as the screen allows. Shown on the home page and on every docs page.
 *
 * @module docs/DocFooter
 * @example
 * ```tsx
 * <DocFooter root="../../" pageKey="architecture" />
 * ```
 */
import { indexSections, isPending } from "./sections";
import "./docs.css";

// Pages not written yet show unlinked; plain links for readers and crawlers alike
export const DocFooter = ({ root, pageKey }: { root: string; pageKey?: string }) => (
  <footer className="doc-footer">
    <nav className="doc-index" aria-label="All documentation">
      {indexSections(pageKey).map(({ key, title, pages }) => (
        <div key={key} className="doc-index-section">
          <h2>{title}</h2>
          <ul>
            {pages.map((page) => (
              <li key={page.key}>
                {isPending(page) ? (
                  <span className="doc-pending">{page.title}</span>
                ) : (
                  <a href={`${root}docs/${page.key}/`}>{page.title}</a>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  </footer>
);
