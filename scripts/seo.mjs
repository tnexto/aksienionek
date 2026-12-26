import { copyFile, readFile, writeFile } from "node:fs/promises";
import { languages, locales, origin, pageMeta } from "../src/seo.ts";

// Keep all entry points beside index.html so the relative asset URLs and
// existing #tree/... links also work under the GitHub Pages project path.
const template = await readFile("dist/index.html", "utf8");
for (const marker of ["<!-- archive-head -->", "<!-- archive-intro -->"]) {
  if (!template.includes(marker)) throw new Error("Missing " + marker);
}
const escape = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const alternates = locales.map(
  (lang) =>
    `<link rel="alternate" hreflang="${lang}" href="${origin}${languages[lang].path}">`,
);
const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Aksienionek",
  alternateName: "Аксеньонок",
  url: origin,
  inLanguage: locales,
};
for (const lang of locales) {
  const { path, title, intro, description } = languages[lang];
  const head = [
    `<title>${escape(title)}</title>`,
    `<link rel="canonical" href="${origin}${path}">`,
    ...alternates,
    `<link rel="alternate" hreflang="x-default" href="${origin}">`,
    ...Object.entries(pageMeta(lang)).map(([key, value]) => {
      const attr = key.startsWith("og:") ? "property" : "name";
      return `<meta ${attr}="${key}" content="${escape(value)}">`;
    }),
    `<script type="application/ld+json">${JSON.stringify(website)}</script>`,
  ];
  const links = locales.map((code) => {
    const { path, name } = languages[code];
    return `<a lang="${code}" href="./${path}">${name}</a>`;
  });
  const body = `<main class="wrap">
    <div class="hero"><h1>${escape(title)}</h1></div>
    <p>${escape(description)}</p>
    <p class="archive-intro">${escape(intro)}</p>
    <nav>${links.join(" ")}</nav>
  </main>`;
  await writeFile(
    "dist/" + (path || "index.html"),
    template
      .replace('<html lang="pl">', `<html lang="${lang}">`)
      .replace("<!-- archive-head -->", head.join("\n    "))
      .replace("<!-- archive-intro -->", body),
  );
}
// Keep existing Polish links working with the home page as their canonical URL.
await copyFile("dist/index.html", "dist/pl.html");

await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${locales.map((lang) => `  <url><loc>${origin}${languages[lang].path}</loc></url>`).join("\n")}
</urlset>
`,
);
await writeFile(
  "dist/robots.txt",
  `User-agent: *
Disallow: /photos/

Sitemap: ${origin}sitemap.xml
`,
);
