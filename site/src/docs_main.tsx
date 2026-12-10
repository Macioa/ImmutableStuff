/**
 * Entry point for the docs pages (/docs/<key>/): mounts DocPage with the page data the HTML
 * carries (a JSON script written by vite_doc_pages.ts), replacing the prerendered text.
 *
 * @module docs_main
 * @example
 * ```html
 * <script type="application/json" id="doc-page-data">{"key":"stateflow","title":"State flow"}</script>
 * <div id="root"></div>
 * <script type="module" src="/src/docs_main.tsx"></script>
 * ```
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@ant-design/v5-patch-for-react-19";
import "@fontsource/cinzel/latin-700.css";
import "./index.css";
import { DocPage } from "./docs/DocPage";
import { readPageData } from "./docs/doc_loader";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DocPage page={readPageData()} />
  </StrictMode>,
);
