/**
 * Entry point for the docs pages (/docs/<key>/): mounts DocPage for the key the page's #root
 * carries in data-page, replacing the prerendered text.
 *
 * @module docs_main
 * @example
 * ```html
 * <div id="root" data-page="why"></div>
 * <script type="module" src="/src/docs_main.tsx"></script>
 * ```
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@ant-design/v5-patch-for-react-19";
import "@fontsource/cinzel/latin-700.css";
import "./index.css";
import { DocPage } from "./docs/DocPage";

const root = document.getElementById("root")!;

createRoot(root).render(
  <StrictMode>
    <DocPage pageKey={root.dataset.page ?? ""} />
  </StrictMode>,
);
