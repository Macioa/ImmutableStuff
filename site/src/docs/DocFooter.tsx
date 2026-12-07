/**
 * The site footer: every high-level docs page as a plain link, grouped by section, then one muted
 * Module Docs column with Internal and Project Modules, their folders and apps folded away so they
 * never crowd the guides. Shown on the home page and on every docs page.
 *
 * @module docs/DocFooter
 * @example
 * ```tsx
 * <DocFooter root="../../" />
 * ```
 */
import { DOC_SECTIONS, isPending, PROJECT_GROUP, STACK_GROUP, type DocPage } from "./sections";
import "./docs.css";

// The Module Docs pages that land each group, as in the navbar
const MODULE_GROUPS: Record<string, string> = { internal: STACK_GROUP, project: PROJECT_GROUP };

const pageUrl = (root: string, key: string) => `${root}docs/${key}/`;

// Pages not written yet show unlinked; plain links for readers and crawlers alike
const PageLink = ({ root, page }: { root: string; page: DocPage }) =>
  isPending(page) ? <span className="doc-pending">{page.title}</span> : <a href={pageUrl(root, page.key)}>{page.title}</a>;

// One module group: its landing link, then its folders or apps, each linking its first module
const ModuleGroup = ({ root, page }: { root: string; page: DocPage }) => {
  const sections = DOC_SECTIONS.filter(({ group }) => group === MODULE_GROUPS[page.key]);
  return (
    <li>
      <PageLink root={root} page={page} />
      {sections.length > 0 && (
        <details>
          <summary>{sections.length} {page.key === "internal" ? "folders" : "apps"}</summary>
          <ul>
            {sections.map(({ key, title, pages }) => (
              <li key={key}>
                <a href={pageUrl(root, pages[0].key)}>{title}</a>
              </li>
            ))}
          </ul>
        </details>
      )}
    </li>
  );
};

export const DocFooter = ({ root }: { root: string; pageKey?: string }) => (
  <footer className="doc-footer">
    <nav className="doc-index" aria-label="All documentation">
      {DOC_SECTIONS.filter(({ group }) => !group).map(({ key, title, pages }) => (
        <div key={key} className={key === "module-docs" ? "doc-index-section doc-index-modules" : "doc-index-section"}>
          <h2>{title}</h2>
          <ul>
            {pages.map((page) =>
              MODULE_GROUPS[page.key] ? (
                <ModuleGroup key={page.key} root={root} page={page} />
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
