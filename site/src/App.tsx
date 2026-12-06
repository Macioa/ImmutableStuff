/**
 * The site's root component: the Immutable Stack landing page with the docs flyout, a demo-only
 * account menu and the install panel.
 *
 * @module App
 * @example
 * ```tsx
 * import App from "./App";
 * createRoot(document.getElementById("root")!).render(<App />);
 * ```
 */
import reactLogo from "./assets/react.svg";
import immutablelogo from "./assets/logo3.webp";
import { Evolution } from "./evolution/Evolution";
// Shared --imm-* tokens and primitives; the page styles depend on them
import "@components/styles.css";

import { Provider } from "react-redux";
import { SiteStore } from "./store";

import { lazy, Suspense, useEffect, useState } from "react";
import { DocsMenu } from "./docs/DocsMenu";
import { DocViewer } from "./docs/DocViewer";
import { Install, VARIANT_COUNT } from "./install/Install";
import "./App.css";
import "./demo/demo.css";

// The account menu brings antd and the auth dialogs; load it after first paint
const UserMenu = lazy(() =>
  import("@components/UserMenu").then(({ UserMenu }) => ({ default: UserMenu })),
);

// Each docs page has a URL: #/docs/<page key>
const pageFromHash = () => window.location.hash.match(/^#\/docs\/([\w-]+)/)?.[1] ?? null;
const openPage = (key: string | null) => {
  window.location.hash = key ? `/docs/${key}` : "";
};

// Feature panels go in <main>: <section className="panel"> with an <h2 className="panel-title">
function App() {
  const [page, setPage] = useState<string | null>(pageFromHash);
  useEffect(() => {
    const sync = () => setPage(pageFromHash());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    if (page) document.querySelector(".doc-viewer")?.scrollIntoView({ behavior: "smooth" });
  }, [page]);
  return (
    <Provider store={SiteStore}>
        <DocsMenu onSelect={openPage} />
        <Suspense fallback={<span className="user-menu user-menu-placeholder" />}>
          <UserMenu />
        </Suspense>
        <>
          <header className="hero">
            <a
              href="https://github.com/macioa/immutablestack"
              target="_blank"
              rel="noreferrer"
              className="banner"
            >
              <h1 className="immutable">Immutable Stack</h1>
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
            <p className="subtitle-beta">Beta.Alpha <span className="coming-soon">(Coming Soon)</span></p>
            <p className="tagline">Elixir · Phoenix · React · Redux</p>
          </header>
          <Evolution />
          <main className="sections">
            {page && <DocViewer pageKey={page} onClose={() => openPage(null)} />}
            {/* Style picker: remove once a variant is chosen */}
            <div className="install-gallery">
              {Array.from({ length: VARIANT_COUNT }, (_, i) => (
                <div key={i} className="install-pick">
                  <span className="install-pick-num">{i + 1}</span>
                  <Install variant={i + 1} />
                </div>
              ))}
            </div>
          </main>
        </>
    </Provider>
  );
}

export default App;
