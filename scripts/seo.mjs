/* Search-engine details for index.html, from src/data/site.js.

   - Every "__SITE_URL__" in index.html becomes site.url (https://marudyaan.com)
     and every "__SITE_TAGLINE__" becomes site.tagline, so each is written in
     one place only.
   - Adds the organisation's details as JSON-LD (schema.org) — what Google
     uses for the site name and the knowledge panel beside search results.
     It is plain data, not a script that runs, so the Content-Security-Policy
     does not need its hash.

   - Fills each page's title, description, canonical link and link-preview
     tags (the "__PAGE_…__" placeholders) from src/data/pages.js, and at
     build time writes one HTML file per page (about.html, donate.html, …)
     plus 404.html. Netlify and Vercel serve each page its own file.

   - At build time also writes each page's content into that file
     (src/entry-server.jsx renders it, in English), so search engines and
     link previews read the page's text and links without running any
     JavaScript, and visitors see it before the JavaScript arrives.
     src/main.jsx then takes the HTML over instead of drawing it again.

   public/robots.txt and public/sitemap.xml are static files and spell the
   domain out; the navigation test checks they match site.url. */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createServer } from "vite";
import { pageTitle, pages } from "../src/data/pages.js";
import { site } from "../src/data/site.js";
import { strings } from "../src/i18n/strings.js";

const description =
  "NGO Marudyaan (মরুদ্যান) is a volunteer-run organisation in Kolkata working on education for children who cannot afford it, festivals for everyone and winter relief.";

export function structuredData() {
  const url = `${site.url}/`;
  const org = {
    "@type": "NGO",
    "@id": `${url}#organization`,
    name: site.name,
    alternateName: [site.nameBn, "Marudyaan"],
    url,
    logo: `${site.url}/images/logo.png`,
    image: `${site.url}/images/og-image.jpg`,
    description,
    slogan: site.tagline,
    foundingDate: "2017-08-24",
    email: site.contact.email,
    telephone: site.contact.phoneHref,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      postalCode: "700056",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Kolkata" },
      { "@type": "State", name: "West Bengal" },
    ],
    sameAs: Object.values(site.social).filter(Boolean),
  };
  const website = {
    "@type": "WebSite",
    "@id": `${url}#website`,
    url,
    name: site.name,
    alternateName: [site.nameBn, "Marudyaan"],
    inLanguage: ["en-IN", "bn-IN"],
    publisher: { "@id": `${url}#organization` },
  };
  return { "@context": "https://schema.org", "@graph": [org, website] };
}

const escapeHtml = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const englishTitle = (path) => pageTitle(path, (key) => strings.en[key]);

/* Fills index.html's __PAGE_*__ placeholders for one page. With
   notFound, the copy is for unknown addresses instead: no canonical link
   or og:url (an unknown address has none) and "noindex". */
export function withPageMeta(html, path, { notFound = false } = {}) {
  const title = notFound ? `404 — ${site.name}` : englishTitle(path);
  const url = site.url + path;
  let out = html
    .replaceAll("__PAGE_TITLE__", escapeHtml(title))
    .replaceAll("__PAGE_DESCRIPTION__", escapeHtml(pages[path].description))
    .replaceAll("__PAGE_URL__", escapeHtml(url));
  if (notFound) {
    out = out
      .replace(/\s*<link rel="canonical"[^>]*>/, "")
      .replace(/\s*<meta property="og:url"[^>]*>/, "")
      .replace(/(<meta name="robots" content=")[^"]*"/, '$1noindex, follow"');
  }
  if (/__PAGE_[A-Z]+__/.test(out)) throw new Error(`seo: a __PAGE_…__ placeholder in index.html was not filled for ${path}`);
  return out;
}

/* The file each page is served from (see public/_redirects). */
export const pageFile = (path) => (path === "/" ? "index.html" : `${path.slice(1)}.html`);

/* Renders pages of the app to HTML with src/entry-server.jsx, through a
   short-lived Vite server so it gets the same plugins as the site (JSX,
   the gallery's photo list…). */
async function pageRenderer() {
  const server = await createServer({
    configFile: join(import.meta.dirname, "..", "vite.config.js"),
    server: { middlewareMode: true, hmr: false, watch: null },
    appType: "custom",
    logLevel: "error",
  });
  const { render } = await server.ssrLoadModule("/src/entry-server.jsx");
  return { page: (path) => render(path), close: () => server.close() };
}

/* Puts a page's rendered content into its <div id="root">, which names the
   page (data-page) so src/main.jsx only takes the HTML over at that page's
   address: a server that answers unknown addresses with index.html (Vite
   preview, Vercel) would otherwise hand the home page to the 404 screen. */
export function withContent(html, content, label) {
  // Inline styles in the HTML would be blocked by the Content-Security-
  // Policy (style-src 'self'); components add theirs once React has taken
  // over (src/hooks/useHydrated.js).
  if (/<[^>]+\sstyle="/.test(content)) throw new Error(`seo: the pre-built ${label} page has an inline style attribute`);
  // React adds <link rel="preload"> hints for the images it renders without
  // lazy loading (the logo, the banner). The site preloads exactly the one
  // photo it needs itself (the hero-preload script in index.html), and
  // these would also be in <body>, on every page. So they are dropped.
  content = content.replace(/<link rel="preload" as="image"[^>]*\/?>/g, "");
  const empty = '<div id="root"></div>';
  if (!html.includes(empty)) throw new Error(`seo: no empty ${empty} in index.html`);
  html = html.replace(empty, `<div id="root" data-page="${escapeHtml(label)}">${content}</div>`);
  return withHeroPreload(html, label === "/");
}

/* The home banner's first photo (the <meta name="hero-preload"> from
   scripts/project-photos.mjs). Now that each page's <img> tags are in its
   HTML, the browser would reach the logo before index.html's script adds
   the banner's preload. So the home page gets the preload as a real
   <link> at the top of <head>, and every other page loses the tag (the
   script then finds nothing to do). It goes straight after the viewport
   tag: before it, a phone would pick the photo's size for a desktop-wide
   screen and then download the right size as well. */
function withHeroPreload(html, home) {
  const meta = html.match(/\s*<meta name="hero-preload" content="([^"]*)">/);
  if (!meta) return html;
  if (!home) return html.replace(meta[0], "");
  const link = JSON.parse(meta[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
  const attrs = { rel: link.rel, as: link.as, href: link.href, imagesrcset: link.imageSrcset, imagesizes: link.imageSizes, fetchpriority: link.fetchPriority };
  const tag = `<link ${Object.entries(attrs)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}="${escapeHtml(v)}"`)
    .join(" ")}>`;
  const viewport = html.match(/<meta name="viewport"[^>]*>/)?.[0];
  if (!viewport) throw new Error("seo: no viewport <meta> in index.html");
  return html.replace(meta[0], "").replace(viewport, `${viewport}\n    ${tag}`);
}

/* The project photos a page shows (its <img> tags under /images/projects/),
   each once, in page order. Left out on purpose: the logo, the donation QR
   code and the team portraits (volunteers' faces stay out of image search). */
export function pagePhotos(content) {
  const srcs = [...content.matchAll(/<img [^>]*?src="(\/images\/projects\/[^"]+)"/g)].map((m) => m[1]);
  return [...new Set(srcs)];
}

/* public/sitemap.xml lists the pages; the built copy also lists each page's
   photos (Google's image sitemap extension), so they can show up in Google
   Images. Built from the pre-rendered pages, so it always matches them. */
export function withSitemapImages(xml, photos) {
  const ns = 'xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"';
  if (!xml.includes(ns)) xml = xml.replace(/<urlset xmlns="[^"]*"/, (m) => `${m} ${ns}`);
  return xml.replace(/<url><loc>([^<]+)<\/loc><\/url>/g, (whole, loc) => {
    const path = loc.slice(site.url.length) || "/";
    const list = photos[path] ?? [];
    if (!list.length) return whole;
    const images = list.map((src) => `
    <image:image><image:loc>${escapeHtml(site.url + src)}</image:loc></image:image>`).join("");
    return `<url>
    <loc>${loc}</loc>${images}
  </url>`;
  });
}

export function seoPlugin() {
  let command = "serve";
  return {
    name: "seo",
    configResolved(config) {
      command = config.command;
    },
    transformIndexHtml(html) {
      // "<" is escaped so no value can ever close the <script> tag early
      const json = JSON.stringify(structuredData()).replace(/</g, "\\u003c");
      html = html
        .replaceAll("__SITE_URL__", site.url)
        .replaceAll("__SITE_TAGLINE__", site.tagline)
        .replace("</head>", `  <script type="application/ld+json">${json}</script>\n  </head>`);
      // `npm run dev` has one page shell for every address; the build fills
      // in each page's own copy below, once Vite has finished index.html
      return command === "build" ? html : withPageMeta(html, "/");
    },
    /* Build: write one copy of the finished page shell per page, each with
       its own title, description, canonical link and link-preview tags, so
       search engines and WhatsApp / Facebook previews see the right page
       without running any JavaScript. Plus 404.html for unknown addresses. */
    async writeBundle({ dir }) {
      const shell = readFileSync(join(dir, "index.html"), "utf8");
      const render = await pageRenderer();
      try {
        const photos = {};
        for (const path of Object.keys(pages)) {
          const content = await render.page(path);
          photos[path] = pagePhotos(content);
          writeFileSync(join(dir, pageFile(path)), withContent(withPageMeta(shell, path), content, path));
        }
        const sitemap = join(dir, "sitemap.xml");
        writeFileSync(sitemap, withSitemapImages(readFileSync(sitemap, "utf8"), photos));
        const notFound = withPageMeta(shell, "/", { notFound: true });
        writeFileSync(join(dir, "404.html"), withContent(notFound, await render.page("/404"), "404"));
      } finally {
        await render.close();
      }
    },
  };
}
