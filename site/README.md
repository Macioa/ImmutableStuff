# Immutable Stack site (Beta.Alpha)

The Immutable Stack launch page (the generated landing page with its evolution animation) as a
standalone Vite + React + Redux app, with:

- **Docs pages** (book button, top left): sections come from `src/docs/sections.ts`. Each page
  is its own URL, `/docs/<key>/`, written as static HTML at build time (title, description,
  canonical link and the page text) by `vite_doc_pages.ts`, so search engines can index it. Set
  `SITE_URL` when building to also write canonical links, `sitemap.xml` and `robots.txt`.
- **Auth widget, demo only** (top right): the generated auth components, unchanged, with the
  network swapped out. `src/demo/mock_api.ts` answers every request with sample data, OAuth
  "popups" sign in at once, and passkeys use a fake credential (`src/demo/ithibati.ts`). No call
  leaves the page. Sign in with an email containing `2fa` to see the second-factor screen.
- **Install panel**: Windows, macOS and Linux commands from
  [imm_stack_install](https://github.com/Macioa/imm_stack_install).
- **Module Docs**: generated HTML under `public/module-docs/internal` (the ImmutableStack tooling)
  and `public/module-docs/project` (a project with every command run).

```sh
npm install
npm run dev     # http://localhost:5180
npm run build   # dist/, relative paths, works from any folder
SITE_URL=https://example.com npm run build   # + canonical links, sitemap.xml, robots.txt
```

## Regenerating module docs

```sh
# Internal: from an ImmutableStack checkout
node scripts/module_docs.mjs internal ../../ImmutableStack

# Project: from a generated umbrella with every command run
node scripts/module_docs.mjs project ../../example_project_umbrella
```
