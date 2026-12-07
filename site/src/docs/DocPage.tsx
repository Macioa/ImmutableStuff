/**
 * A docs page: the docs button, the Immutable Stack logo linking home, and the page itself (its
 * text, its written content, or the generated module docs in a frame). The page's content comes
 * from its own HTML (doc_loader.ts readPageData), and a written page's component loads as its own
 * chunk, so a page carries nothing of the others. No account menu, title or animation.
 *
 * @module docs/DocPage
 * @example
 * ```tsx
 * <DocPage page={readPageData()} />
 * ```
 */
import { Suspense } from "react";
import reactLogo from "../assets/react.svg";
import immutablelogo from "../assets/logo3.webp";
import "@components/styles.css";
import "../App.css";
import { DocsMenu } from "./DocsMenu";
import { DocFooter } from "./DocFooter";
import { DOC_CONTENT } from "./pages";
import type { PageData } from "./doc_loader";
import "./docs.css";

// Docs pages are served from docs/<key>/, two folders below the site root
const ROOT = "../../";

// The page's own text: its frame, its written component, or its body
const PageBody = ({ page }: { page?: PageData }) => {
  const Content = page?.content ? DOC_CONTENT[page.content] : undefined;
  if (page?.href)
    return (
      <>
        <iframe className="doc-frame" src={`${ROOT}${page.href}`} title={page.title} />
        <a href={`${ROOT}${page.href}`} target="_blank" rel="noreferrer">
          Open in a new tab
        </a>
      </>
    );
  if (Content)
    return (
      <Suspense fallback={<p className="doc-pending">Loading…</p>}>
        <Content />
      </Suspense>
    );
  return <p>{page?.body ?? <a href={ROOT}>Back to the home page</a>}</p>;
};

export const DocPage = ({ page }: { page?: PageData }) => (
  <>
    <DocsMenu root={ROOT} page={page} />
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
    <main className="sections doc-main">
      <article className="panel doc-page">
        <h1 className="panel-title">{page?.title ?? "Page not found"}</h1>
        {page?.image && <img className="doc-figure" src={`${ROOT}${page.image.src}`} alt={page.image.alt} />}
        <PageBody page={page} />
      </article>
    </main>
    <DocFooter root={ROOT} />
  </>
);
