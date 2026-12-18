import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const distSsrDir = path.join(rootDir, 'dist-ssr');

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMetaByName(html, name, content) {
  const escaped = escapeHtmlAttr(content);
  const regex = new RegExp(
    `<meta\\b[^>]*\\bname=["']${name}["'][^>]*>`,
    'i'
  );
  const tag = `<meta name="${name}" content="${escaped}" />`;
  return regex.test(html) ? html.replace(regex, tag) : html.replace('</head>', `  ${tag}\n  </head>`);
}

function replaceMetaByProperty(html, property, content) {
  const escaped = escapeHtmlAttr(content);
  const regex = new RegExp(
    `<meta\\b[^>]*\\bproperty=["']${property}["'][^>]*>`,
    'i'
  );
  const tag = `<meta property="${property}" content="${escaped}" />`;
  return regex.test(html) ? html.replace(regex, tag) : html.replace('</head>', `  ${tag}\n  </head>`);
}

function replaceCanonical(html, canonicalUrl) {
  const escaped = escapeHtmlAttr(canonicalUrl);
  const regex = /<link\b[^>]*\brel=["']canonical["'][^>]*>/i;
  const tag = `<link rel="canonical" href="${escaped}" />`;
  return regex.test(html) ? html.replace(regex, tag) : html.replace('</head>', `  ${tag}\n  </head>`);
}

function replaceJsonLd(html, jsonLdObj) {
  const serialized = JSON.stringify(jsonLdObj).replace(/</g, '\\u003c');
  const scriptTag = `<script id="spintripp-jsonld" type="application/ld+json">${serialized}</script>`;
  const regex = /<script\b[^>]*\bid=["']spintripp-jsonld["'][^>]*>[\s\S]*?<\/script>/i;
  return regex.test(html)
    ? html.replace(regex, scriptTag)
    : html.replace('</head>', `  ${scriptTag}\n  </head>`);
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing client build template at ${templatePath}`);
  }
  const templateHtml = fs.readFileSync(templatePath, 'utf8');

  const ssrEntryFile = path.join(distSsrDir, 'entry-server.js');
  if (!fs.existsSync(ssrEntryFile)) {
    throw new Error(`Missing SSR bundle at ${ssrEntryFile}`);
  }

  const { render, PRERENDER_ROUTES } = await import(pathToFileURL(ssrEntryFile).href);

  let renderedCount = 0;
  for (const route of PRERENDER_ROUTES) {
    const { html: appHtml, seo } = render(route);
    let pageHtml = templateHtml.replace(
      /<div id="root"><\/div>/i,
      `<div id="root">${appHtml}</div>`
    );

    if (seo) {
      pageHtml = pageHtml.replace(
        /<title>[\s\S]*?<\/title>/i,
        `<title>${escapeHtmlText(seo.title)}</title>`
      );
      pageHtml = replaceMetaByName(pageHtml, 'description', seo.description);
      pageHtml = replaceCanonical(pageHtml, seo.canonicalUrl);
      pageHtml = replaceMetaByProperty(pageHtml, 'og:type', seo.ogType);
      pageHtml = replaceMetaByProperty(pageHtml, 'og:url', seo.canonicalUrl);
      pageHtml = replaceMetaByProperty(pageHtml, 'og:title', seo.title);
      pageHtml = replaceMetaByProperty(pageHtml, 'og:description', seo.description);
      pageHtml = replaceMetaByProperty(pageHtml, 'og:image', seo.heroImageUrl);
      pageHtml = replaceMetaByName(pageHtml, 'twitter:title', seo.title);
      pageHtml = replaceMetaByName(pageHtml, 'twitter:description', seo.description);
      pageHtml = replaceMetaByName(pageHtml, 'twitter:image', seo.heroImageUrl);
      pageHtml = replaceJsonLd(pageHtml, seo.jsonLd);
    }

    const outFile =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, `${route.replace(/^\/+|\/+$/g, '')}.html`);

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, pageHtml, 'utf8');
    renderedCount++;
  }

  // Clean up temporary SSR build directory
  fs.rmSync(distSsrDir, { recursive: true, force: true });

  console.log(`Pre-rendered ${renderedCount} static HTML pages with full JSON-LD & meta tags into dist/.`);
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
