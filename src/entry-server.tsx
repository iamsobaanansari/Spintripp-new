import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { SeoCollectorContext, ResolvedSeoData } from './components/SeoHead';
import { PACKAGES } from './data/packages';
import { DESTINATIONS } from './data/destinations';
import { BLOG_POSTS } from './data/blog';

export const PRERENDER_ROUTES: string[] = [
  '/',
  '/packages',
  ...PACKAGES.map((p) => p.path),
  '/destinations',
  ...DESTINATIONS.map((d) => d.path),
  '/blog',
  ...BLOG_POSTS.map((b) => b.path),
  '/about',
  '/contact',
];

export function render(url: string): { html: string; seo: ResolvedSeoData | null } {
  let collectedSeo: ResolvedSeoData | null = null;

  const html = renderToString(
    <SeoCollectorContext.Provider
      value={(data) => {
        collectedSeo = data;
      }}
    >
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </SeoCollectorContext.Provider>
  );

  return { html, seo: collectedSeo };
}
