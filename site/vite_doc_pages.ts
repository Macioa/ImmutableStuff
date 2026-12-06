/**
 * Vite plugin that gives every docs page its own URL, /docs/<key>/, as real HTML: the page's title,
 * description, canonical link and readable text are written into the document, so crawlers see
 * the content before any script runs. Dev serves docs.html filled in per request; a build writes
 * dist/docs/<key>/index.html for each page. /docs/ itself sends the reader to the home page with the
 * docs flyout open (?docs). A build also writes sitemap.xml and robots.txt when SITE_URL is set.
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

const DOCS_ROOT = /^\/docs\/?(?:index\.html)?(?:\?.*)?$/;

// dist/docs/index.html: a redirect to the home page with the docs flyout open
const DOCS_REDIRECT = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8" /><title>Docs | Immutable Stack</title><meta name="robots" content="noindex" /><meta http-equiv="refresh" content="0; url=../?docs" /><script>location.replace("../?docs")</script></head><body><a href="../?docs">Immutable Stack docs</a></body></html>
`;

const esc = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const describe = (page: DocPage) => page.description ?? page.body ?? `${page.title}: Immutable Stack docs`;

type Logos = { react: string; mark: string };

// Crawlable copy of DocPage's markup in #root (same elements and classes, so the built page looks
// the same before React mounts and replaces it): logo, the page text and links to every page.
const staticContent = (page: DocPage, logos: Logos) => {
  const index = DOC_SECTIONS.map(
      ({ title, pages }) =>
        `<div class="doc-index-section"><h2>${esc(title)}</h2><ul>${pages
          .map((p) => `<li><a href="${ROOT}docs/${p.key}/">${esc(p.title)}</a></li>`)
          .join("")}</ul></div>`,
    ).join(""),
    body = page.href
      ? `<iframe class="doc-frame" src="${ROOT}${page.href}" title="${esc(page.title)}"></iframe><a href="${ROOT}${page.href}" target="_blank" rel="noreferrer">Open in a new tab</a>`
      : `<p>${esc(page.body ?? "")}</p>`;
  const figure = page.image
    ? `<img class="doc-figure" src="${ROOT}${page.image.src}" alt="${esc(page.image.alt)}">`
    : "";
  return `<header class="hero doc-hero"><a href="${ROOT}" class="banner" aria-label="Immutable Stack home"><span class="logo-overlay-container"><img src="${logos.react}" class="logo react" alt="" width="62" height="62"><img src="${logos.mark}" class="logo phoenix" alt="Immutable Stack logo" width="96" height="96"></span></a></header><main class="sections"><article class="panel doc-page"><h1 class="panel-title">${esc(page.title)}</h1>${figure}${body}</article><nav class="doc-index" aria-label="All documentation">${index}</nav></main>`;
};

const canonical = (siteUrl: string | undefined, key: string) =>
  siteUrl ? `<link rel="canonical" href="${siteUrl.replace(/\/$/, "")}/docs/${key}/" />` : "";

// Dev leaves #root empty: its CSS arrives with the scripts, so the copy would flash unstyled
export const renderDocHtml = (template: string, page: DocPage, siteUrl?: string, logos?: Logos) =>
  template
    .replace(/(href|src)="\.\//g, `$1="${ROOT}`)
    .replaceAll("__DOC_TITLE__", `${esc(page.title)} | Immutable Stack`)
    .replaceAll("__DOC_DESCRIPTION__", esc(describe(page)))
    .replace("<!--doc:canonical-->", canonical(siteUrl, page.key))
    .replace("__DOC_KEY__", page.key)
    .replace("<!--doc:content-->", logos ? staticContent(page, logos) : "");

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
  const logos: Logos = { react: "", mark: "" };
  return {
    name: "immutable-doc-pages",
    configResolved: (config) => {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    configureServer: (server) => {
      server.middlewares.use(async (req, res, next) => {
        if (req.url && DOCS_ROOT.test(req.url)) return res.writeHead(302, { Location: "/?docs" }).end();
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
    // The built logo files, for the static copy's <img> tags
    generateBundle: (_options, bundle) => {
      const named = (pattern: RegExp) => Object.keys(bundle).find((file) => pattern.test(file)) ?? "";
      logos.react = `${ROOT}${named(/react-[\w-]+\.svg$/)}`;
      logos.mark = `${ROOT}${named(/logo3-[\w-]+\.webp$/)}`;
    },
    closeBundle: () => {
      const built = path.join(outDir, "docs.html");
      if (!existsSync(built)) return;
      const template = readFileSync(built, "utf8");
      DOC_SECTIONS.flatMap(({ pages }) => pages).forEach((page) => {
        const dir = path.join(outDir, "docs", page.key);
        mkdirSync(dir, { recursive: true });
        writeFileSync(path.join(dir, "index.html"), renderDocHtml(template, page, siteUrl, logos));
      });
      writeFileSync(path.join(outDir, "docs", "index.html"), DOCS_REDIRECT);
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
