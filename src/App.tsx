import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { PACKAGES } from './data/packages';
import { getDestinationBySlug } from './data/destinations';
import { getBlogBySlug } from './data/blog';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { PackagesHubPage } from './pages/PackagesHubPage';
import { PackageDetailPage } from './pages/PackageDetailPage';
import { DestinationsHubPage } from './pages/DestinationsHubPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { BlogHubPage } from './pages/BlogHubPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function DestinationRoute() {
  const { slug } = useParams();
  const destination = slug ? getDestinationBySlug(slug) : undefined;
  if (!destination) {
    return <Navigate to="/destinations" replace />;
  }
  return <DestinationDetailPage destination={destination} />;
}

function BlogRoute() {
  const { slug } = useParams();
  const post = slug ? getBlogBySlug(slug) : undefined;
  if (!post) {
    return <Navigate to="/blog" replace />;
  }
  return <BlogArticlePage post={post} />;
}

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#580869] focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
      >
        Skip to content
      </a>
      <div className="min-h-screen flex flex-col bg-[#FAF6FB] text-[#241529]">
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/packages" element={<PackagesHubPage />} />

            {/* Dedicated SEO-Targeted Package Routes (Chardham + Pan-India Packages) */}
            {PACKAGES.map((pkg) => (
              <Route
                key={pkg.slug}
                path={pkg.path}
                element={<PackageDetailPage pkg={pkg} />}
              />
            ))}

            {/* Destinations Hub + 4 Dham Pages */}
            <Route path="/destinations" element={<DestinationsHubPage />} />
            <Route path="/destinations/:slug" element={<DestinationRoute />} />

            {/* Travel Guides / Blog Hub + 5 Full Articles */}
            <Route path="/blog" element={<BlogHubPage />} />
            <Route path="/blog/:slug" element={<BlogRoute />} />

            {/* Brand & Lead Capture Pages */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* Fallback to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
