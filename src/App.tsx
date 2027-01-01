import React, { lazy, Suspense, useState, useEffect, useLayoutEffect } from 'react';
import { PageId, Language, QRType, QRHistoryItem, StudioDraft } from './types';
import { updateDocumentSEO } from './utils/seo';
import { trackPageView } from './utils/analytics';
import { getStoredHistory, setStoredLanguage } from './utils/storage';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ImageCompressor } from './pages/ImageCompressor';
import { HistoryDrawer } from './components/QRStudio/HistoryDrawer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { FAQPage } from './pages/FAQPage';
import { SitemapView } from './pages/SitemapView';
import { RobotsView } from './pages/RobotsView';

const PdfMerge = lazy(() => import('./pages/PdfMerge').then(module => ({ default: module.PdfMerge })));
const ImagesToPdf = lazy(() => import('./pages/ImagesToPdf').then(module => ({ default: module.ImagesToPdf })));
const ImageResizer = lazy(() => import('./pages/ImageResizer').then(module => ({ default: module.ImageResizer })));

const QRScanner = lazy(() => import('./pages/QRScanner').then(module => ({ default: module.QRScanner })));
const BulkQR = lazy(() => import('./pages/BulkQR').then(module => ({ default: module.BulkQR })));
const MenuCards = lazy(() => import('./pages/MenuCards').then(module => ({ default: module.MenuCards })));
const GeneratorPage = lazy(() => import('./pages/GeneratorPage').then(module => ({ default: module.GeneratorPage })));
const ToolLandingPage = lazy(() => import('./pages/ToolLandingPage').then(module => ({ default: module.ToolLandingPage })));

function InitialPageReady() {
  useLayoutEffect(() => {
    document.querySelector('body > .seo-static-content')?.remove();
  }, []);
  return null;
}

const ROUTES: Record<string, PageId> = {
  '/': 'home',
  '/tools/qr-scanner': 'scanner',
  '/tools/bulk-qr-generator': 'bulk',
  '/tools/menu-qr-code': 'menu',
  '/generator': 'generator',
  '/tools/image-resizer': 'image-resizer',
  '/tools/image-compressor': 'image-compressor',
  '/tools/images-to-pdf': 'images-to-pdf',
  '/tools/merge-pdf': 'pdf-merge',
  '/tools/url': 'url',
  '/tools/wifi': 'wifi',
  '/tools/whatsapp': 'whatsapp',
  '/tools/business-vcard': 'business',
  '/about': 'about',
  '/contact': 'contact',
  '/privacy': 'privacy',
  '/terms': 'terms',
  '/faq': 'faq',
  '/sitemap': 'sitemap',
  '/robots': 'robots',
};

const PATHS: Partial<Record<PageId, string>> = Object.fromEntries(
  Object.entries(ROUTES).map(([path, page]) => [page, path])
) as Partial<Record<PageId, string>>;

const LANGUAGES: Language[] = ['en', 'ar', 'fr', 'es'];

function getRouteFromLocation(): { page: PageId; lang: Language } {
  if (typeof window === 'undefined') return { page: 'home', lang: 'en' };

  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const segments = rawPath.split('/').filter(Boolean);
  const hasLocalePrefix = segments.length > 0 && LANGUAGES.includes(segments[0] as Language);
  const lang = hasLocalePrefix ? segments[0] as Language : 'en';
  const routePath = hasLocalePrefix
    ? (segments.length > 1 ? `/${segments.slice(1).join('/')}` : '/')
    : rawPath;

  if (ROUTES[routePath]) return { page: ROUTES[routePath], lang };

  // Keep old hash links working while moving to crawlable localized paths.
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase() as PageId;
  const validPages: PageId[] = [
    'home', 'generator', 'scanner', 'bulk', 'menu', 'image-resizer', 'image-compressor', 'images-to-pdf', 'pdf-merge', 'url', 'wifi', 'whatsapp', 'business',
    'about', 'contact', 'privacy', 'terms', 'faq', 'sitemap', 'robots'
  ];
  return { page: validPages.includes(hash) ? hash : 'home', lang };
}

function localizedPath(page: PageId, lang: Language): string {
  const path = PATHS[page] || '/';
  if (lang === 'en') return path;
  return path === '/' ? `/${lang}/` : `/${lang}${path}`;
}

export default function App() {
  const initialRoute = getRouteFromLocation();
  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.page);
  const [lang, setLangState] = useState<Language>(initialRoute.lang);
  const [historyItems, setHistoryItems] = useState<QRHistoryItem[]>(() => getStoredHistory());
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const [studioDraft, setStudioDraft] = useState<StudioDraft | null>(null);
  const [generatorType, setGeneratorType] = useState<QRType>('url');
  const [historyToLoad, setHistoryToLoad] = useState<QRHistoryItem | null>(null);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    setStoredLanguage(newLang);
  };

  useEffect(() => {
    const handleLocationChange = () => {
      const route = getRouteFromLocation();
      setStudioDraft(null);
      setHistoryToLoad(null);
      setCurrentPage(route.page);
      setLangState(route.lang);
      setStoredLanguage(route.lang);
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  useEffect(() => {
    updateDocumentSEO(currentPage, lang);
    trackPageView(localizedPath(currentPage, lang));
    const expectedPath = localizedPath(currentPage, lang);
    if (window.location.pathname !== expectedPath) {
      window.history.replaceState(null, '', expectedPath);
    }
  }, [currentPage, lang]);

  const refreshHistory = () => setHistoryItems(getStoredHistory());

  const handleNavigate = (page: PageId, type?: QRType, draft?: StudioDraft) => {
    setStudioDraft(draft ?? null);
    setHistoryToLoad(null);
    if (type) setGeneratorType(type);
    const nextPath = localizedPath(page, lang);
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoadHistoryItem = (item: QRHistoryItem) => {
    setStudioDraft(null);
    setHistoryToLoad({ ...item });
    setGeneratorType(item.type);
    const nextPath = localizedPath('generator', lang);
    if (window.location.pathname !== nextPath) window.history.pushState(null, '', nextPath);
    setCurrentPage('generator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-indigo-100 selection:text-indigo-950">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        lang={lang}
        setLang={setLang}
        openHistory={() => setIsHistoryOpen(true)}
        historyCount={historyItems.length}
      />
      <main className="flex-1">
        <Suspense fallback={<div role="status" className="mx-auto min-h-[100svh] max-w-5xl px-6 py-16 text-sm text-slate-600">{lang === 'ar' ? 'جارٍ تحميل الأداة…' : lang === 'fr' ? 'Chargement de l’outil…' : lang === 'es' ? 'Cargando herramienta…' : 'Loading tool…'}</div>}>
        {currentPage === 'home' && <HomePage lang={lang} onNavigate={handleNavigate} />}
        {currentPage === 'scanner' && <QRScanner lang={lang} />}
        {currentPage === 'bulk' && <BulkQR lang={lang} />}
        {currentPage === 'menu' && <MenuCards lang={lang} />}
        {currentPage === 'image-resizer' && <ImageResizer lang={lang} />}
        {currentPage === 'image-compressor' && <ImageCompressor lang={lang} />}
        {currentPage === 'images-to-pdf' && <ImagesToPdf lang={lang} />}
        {currentPage === 'pdf-merge' && <PdfMerge lang={lang} />}
        {currentPage === 'generator' && (
          <GeneratorPage
            initialType={generatorType}
            initialDraft={studioDraft}
            lang={lang}
            onNavigate={handleNavigate}
            onHistoryUpdated={refreshHistory}
            historyToLoad={historyToLoad}
          />
        )}
        {currentPage === 'url' && <ToolLandingPage tool="url" lang={lang} onNavigate={handleNavigate} onHistoryUpdated={refreshHistory} />}
        {currentPage === 'wifi' && <ToolLandingPage tool="wifi" lang={lang} onNavigate={handleNavigate} onHistoryUpdated={refreshHistory} />}
        {currentPage === 'whatsapp' && <ToolLandingPage tool="whatsapp" lang={lang} onNavigate={handleNavigate} onHistoryUpdated={refreshHistory} />}
        {currentPage === 'business' && <ToolLandingPage tool="business" lang={lang} onNavigate={handleNavigate} onHistoryUpdated={refreshHistory} />}
        {currentPage === 'about' && <AboutPage lang={lang} onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactPage lang={lang} />}
        {currentPage === 'privacy' && <PrivacyPage lang={lang} />}
        {currentPage === 'terms' && <TermsPage lang={lang} />}
        {currentPage === 'faq' && <FAQPage lang={lang} onNavigate={handleNavigate} />}
        {currentPage === 'sitemap' && <SitemapView />}
        {currentPage === 'robots' && <RobotsView />}
        <InitialPageReady />
        </Suspense>
      </main>
      <Footer lang={lang} onNavigate={handleNavigate} />
      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={historyItems}
        onHistoryUpdated={refreshHistory}
        onLoadItem={handleLoadHistoryItem}
        lang={lang}
      />
    </div>
  );
}
