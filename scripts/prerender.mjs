// Gera dist/<rota>/index.html com o conteúdo já no HTML inicial.
// Rodar depois de: vite build && vite build --ssr src/entry-server.tsx --outDir dist/server
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dist = path.resolve("dist");
const serverDir = path.join(dist, "server");
const { render, routeSeo, SITE_URL } = await import(
  pathToFileURL(path.join(serverDir, "entry-server.js")).href
);

const escAttr = (v) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function setTag(html, pattern, replacement, insertBeforeHead) {
  if (pattern.test(html)) return html.replace(pattern, replacement);
  return html.replace("</head>", `    ${insertBeforeHead}\n  </head>`);
}

const template = await readFile(path.join(dist, "index.html"), "utf8");

for (const [route, seo] of Object.entries(routeSeo)) {
  const url = `${SITE_URL}${seo.path}`;
  const body = render(route);
  let html = template.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escAttr(seo.title)}</title>`);
  html = setTag(html, /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escAttr(seo.description)}" />`,
    `<meta name="description" content="${escAttr(seo.description)}" />`);
  html = setTag(html, /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escAttr(seo.title)}" />`,
    `<meta property="og:title" content="${escAttr(seo.title)}" />`);
  html = setTag(html, /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escAttr(seo.description)}" />`,
    `<meta property="og:description" content="${escAttr(seo.description)}" />`);
  html = setTag(html, /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:url" content="${url}" />`);
  html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="canonical" href="${url}" />`);

  const out = route === "/" ? path.join(dist, "index.html") : path.join(dist, route.slice(1), "index.html");
  // JSON-LD gerado por JSON.stringify, sempre com sintaxe válida.
  const ld = `<script type="application/ld+json">${JSON.stringify(seo.jsonLd).replace(/</g, "\\u003c")}</script>`;
  html = html.replace("</head>", `    ${ld}\n  </head>`);

  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, html, "utf8");
  console.log(`pré-render: ${route} -> ${path.relative(process.cwd(), out)}`);
}

await rm(serverDir, { recursive: true, force: true });
