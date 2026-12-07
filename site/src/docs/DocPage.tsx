/**
 * A docs page: the docs button, the Immutable Stack logo linking home, and the page itself (its
 * text, or the generated module docs in a frame). No account menu, title or animation.
 *
 * @module docs/DocPage
 * @example
 * ```tsx
 * <DocPage pageKey="why" />
 * ```
 */
import reactLogo from "../assets/react.svg";
import immutablelogo from "../assets/logo3.webp";
import "@components/styles.css";
import "../App.css";
import { DocsMenu } from "./DocsMenu";
import { findPage, indexSections, isPending } from "./sections";
import "./docs.css";

// Docs pages are served from docs/<key>/, two folders below the site root
const ROOT = "../../";

// Every docs page, linked: plain links for readers and crawlers alike; pages not written yet unlinked
const DocIndex = ({ pageKey }: { pageKey: string }) => (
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
                <a href={`${ROOT}docs/${page.key}/`}>{page.title}</a>
              )}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </nav>
);

export const DocPage = ({ pageKey }: { pageKey: string }) => {
  const page = findPage(pageKey);

  return (
    <>
      <DocsMenu root={ROOT} current={pageKey} />
      <header className="hero doc-hero">
        <a href={ROOT} className="banner" aria-label="Immutable Stack home">
          <span className="logo-overlay-container">
            <img src={reactLogo} className="logo react" alt="" width={62} height={62} />
            <img
              src={immutablelogo}
              className="logo phoenix"
              alt="Immutable Stack logo"
              width={96}
              height={96}
            />
          </span>
        </a>
      </header>
      <main className="sections">
        <article className="panel doc-page">
          <h1 className="panel-title">{page?.title ?? "Page not found"}</h1>
          {page?.image && <img className="doc-figure" src={`${ROOT}${page.image.src}`} alt={page.image.alt} />}
          {page?.href ? (
            <>
              <iframe className="doc-frame" src={`${ROOT}${page.href}`} title={page.title} />
              <a href={`${ROOT}${page.href}`} target="_blank" rel="noreferrer">
                Open in a new tab
              </a>
            </>
          ) : (
            <p>{page?.body ?? <a href={ROOT}>Back to the home page</a>}</p>
          )}
        </article>
        <DocIndex pageKey={pageKey} />
      </main>
    </>
  );
};
