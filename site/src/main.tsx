/**
 * The UI's entry point: mounts App into the #root element of index.html.
 *
 * @module main
 * @example
 * ```html
 * <div id="root"></div>
 * <script type="module" src="/src/main.tsx"></script>
 * ```
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// antd 5 static Modal/message need this to render under React 19.
import "@ant-design/v5-patch-for-react-19";
// Display font fallback for systems without Copperplate; only downloaded when used.
import "@fontsource/cinzel/latin-700.css";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
