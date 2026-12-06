/**
 * Vite plugin that gives every docs page its own URL, /docs/<key>/, as real HTML: the page's title,
 * description, canonical link and readable text are written into the document, so crawlers see
 * the content before any script runs. Dev serves docs.html filled in per request; a build writes
 * dist/docs/<key>/index.html for each page, plus sitemap.xml and robots.txt when SITE_URL is set.
 *
 * @module vite_doc_pages
 * @example
 * ```ts
 * import { docPages } from "./vite_doc_pages.ts";
 * export default defineConfig({ plugins: [docPages()] });
 * // SITE_URL=https://immutablestack.dev npm run build
 * ```
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { DOC_SECTIONS, findPage, type DocPage } from "./src/docs/sections.ts";

// Pages live two folders down, so the template's "./" links climb back to the site root
const ROOT = "../../";
const PAGE_URL = /^\/docs\/([\w-]+)(\/?)(?:index\.html)?(?:\?.*)?$/;

const esc = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const describe = (page: DocPage) => page.description ?? page.body ?? `${page.title}: Immutable Stack docs`;

// Crawlable fallback in #root: the page text and links to every other page. React replaces it.
const staticContent = (page: DocPage) => {
  const links = DOC_SECTIONS.map(
      ({ title, pages }) =>
        `<li>${esc(title)}<ul>${pages
          .map((p) => `<li><a href="${ROOT}docs/${p.key}/">${esc(p.title)}</a></li>`)
          .join("")}</ul></li>`,
    ).join(""),
    body = page.href
      ? `<p><a href="${ROOT}${page.href}">${esc(page.title)}</a></p>`
      : `<p>${esc(page.body ?? "")}</p>`;
  return `<header><a href="${ROOT}">Immutable Stack</a></header><main><article><h1>${esc(page.title)}</h1>${body}</article></main><nav aria-label="Documentation"><ul>${links}</ul></nav>`;
};

const canonical = (siteUrl: string | undefined, key: string) =>
  siteUrl ? `<link rel="canonical" href="${siteUrl.replace(/\/$/, "")}/docs/${key}/" />` : "";

export const renderDocHtml = (template: string, page: DocPage, siteUrl?: string) =>
  template
    .replace(/(href|src)="\.\//g, `$1="${ROOT}`)
    .replaceAll("__DOC_TITLE__", `${esc(page.title)} | Immutable Stack`)
    .replaceAll("__DOC_DESCRIPTION__", esc(describe(page)))
    .replace("<!--doc:canonical-->", canonical(siteUrl, page.key))
    .replace("__DOC_KEY__", page.key)
    .replace("<!--doc:content-->", staticContent(page));

const sitemap = (siteUrl: string) => {
  const base = siteUrl.replace(/\/$/, ""),
    urls = ["/", ...DOC_SECTIONS.flatMap(({ pages }) => pages.map(({ key }) => `/docs/${key}/`))];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${base}${url}</loc></url>`).join("\n")}
</urlset>
`;
};

export const docPages = (): Plugin => {
  const siteUrl = process.env.SITE_URL;
  let outDir = "dist";
  return {
    name: "immutable-doc-pages",
    configResolved: (config) => {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    configureServer: (server) => {
      server.middlewares.use(async (req, res, next) => {
        const match = req.url?.match(PAGE_URL),
          page = match && findPage(match[1]);
        if (!match || !page) return next();
        // Relative links need the trailing slash
        if (!match[2]) return res.writeHead(301, { Location: `/docs/${page.key}/` }).end();
        const template = readFileSync(path.resolve(server.config.root, "docs.html"), "utf8"),
          html = await server.transformIndexHtml(req.url!, renderDocHtml(template, page, siteUrl));
        res.setHeader("Content-Type", "text/html").end(html);
      });
    },
    closeBundle: () => {
      const built = path.join(outDir, "docs.html");
      if (!existsSync(built)) return;
      const template = readFileSync(built, "utf8");
      DOC_SECTIONS.flatMap(({ pages }) => pages).forEach((page) => {
        const dir = path.join(outDir, "docs", page.key);
        mkdirSync(dir, { recursive: true });
        writeFileSync(path.join(dir, "index.html"), renderDocHtml(template, page, siteUrl));
      });
      rmSync(built);
      if (!siteUrl) return;
      writeFileSync(path.join(outDir, "sitemap.xml"), sitemap(siteUrl));
      writeFileSync(
        path.join(outDir, "robots.txt"),
        `User-agent: *\nAllow: /\nSitemap: ${siteUrl.replace(/\/$/, "")}/sitemap.xml\n`,
      );
    },
  };
};
