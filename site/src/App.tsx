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

import { lazy, Suspense, useState } from "react";
import { DocsMenu } from "./docs/DocsMenu";
import { DocViewer } from "./docs/DocViewer";
import { Install } from "./install/Install";
import "./App.css";
import "./demo/demo.css";

// The account menu brings antd and the auth dialogs; load it after first paint
const UserMenu = lazy(() =>
  import("@components/UserMenu").then(({ UserMenu }) => ({ default: UserMenu })),
);

// Feature panels go in <main>: <section className="panel"> with an <h2 className="panel-title">
function App() {
  const [page, setPage] = useState<string | null>(null);
  return (
    <Provider store={SiteStore}>
        <DocsMenu onSelect={setPage} />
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
            <p className="subtitle-beta">Beta.Alpha</p>
            <p className="tagline">Elixir · Phoenix · React · Redux</p>
          </header>
          <Evolution />
          <main className="sections">
            {page && <DocViewer pageKey={page} onClose={() => setPage(null)} />}
            <Install />
          </main>
        </>
    </Provider>
  );
}

export default App;
