import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { PAGES, REDIRECTS } from "./src/data/pages.js";

const ORIGIN = "https://buildwithad.dev";

const GILTLANE_ROUTES = [
  "/giltlane",
  "/giltlane/deck",
  "/giltlane/sizzle",
  "/giltlane/one-pager",
  "/giltlane/work/education-crm",
];

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function pageMeta(path, { title, description }) {
  const url = `${ORIGIN}${path === "/" ? "/" : `${path}/`}`;
  const [t, d] = [escapeHtml(title), escapeHtml(description)];
  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:image" content="${ORIGIN}/assets/work/share.jpg" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join("\n    ");
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      // GitHub Pages has no server routing, so each route gets its own index.html.
      name: "gh-pages-static-routes",
      closeBundle() {
        const dist = resolve("dist");
        const base = readFileSync(resolve(dist, "index.html"), "utf8");
        const render = (meta) =>
          base.replace(/<!-- page-meta -->[\s\S]*?<!-- \/page-meta -->/, () => meta);
        const write = (path, html) => {
          const dir = resolve(dist, `.${path}`);
          mkdirSync(dir, { recursive: true });
          writeFileSync(resolve(dir, "index.html"), html);
        };

        for (const [path, page] of Object.entries(PAGES)) write(path, render(pageMeta(path, page)));
        for (const [from, to] of Object.entries(REDIRECTS)) write(from, render(pageMeta(to, PAGES[to])));
        for (const path of GILTLANE_ROUTES) write(path, render("<title>Giltlane</title>"));

        // Also serves the unlisted prospect previews, which should stay out of search.
        writeFileSync(
          resolve(dist, "404.html"),
          render('<title>BuildWithAD</title>\n    <meta name="robots" content="noindex" />')
        );
      },
    },
  ],
});
