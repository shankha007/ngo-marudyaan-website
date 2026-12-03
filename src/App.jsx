import { Suspense, lazy, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import BackToTop from "./components/BackToTop";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import { useLang } from "./i18n/LanguageContext";
import Home from "./pages/Home";

/* Every page except Home is its own small file, downloaded only when it
   is needed, so the first visit loads less. Once the page is idle, the
   others are fetched quietly in the background, so moving between pages
   still feels instant. */
const pages = {
  About: () => import("./pages/About"),
  PastWorks: () => import("./pages/PastWorks"),
  Gallery: () => import("./pages/Gallery"),
  GetInvolved: () => import("./pages/GetInvolved"),
  RequestHelp: () => import("./pages/RequestHelp"),
  Donate: () => import("./pages/Donate"),
  Contact: () => import("./pages/Contact"),
  Privacy: () => import("./pages/Privacy"),
  NotFound: () => import("./pages/NotFound"),
};
/* A lazily loaded page that can also be loaded ahead (preload). Once its
   file is in, it renders straight away instead of waiting a moment. */
function page(load) {
  let Loaded = null;
  const remember = (m) => {
    Loaded = m.default;
    return m;
  };
  const Lazy = lazy(() => load().then(remember));
  const Page = (props) => (Loaded ? <Loaded {...props} /> : <Lazy {...props} />);
  Page.preload = () => load().then(remember);
  return Page;
}
const About = page(pages.About);
const PastWorks = page(pages.PastWorks);
const Gallery = page(pages.Gallery);
const GetInvolved = page(pages.GetInvolved);
const RequestHelp = page(pages.RequestHelp);
const Donate = page(pages.Donate);
const Contact = page(pages.Contact);
const Privacy = page(pages.Privacy);
const NotFound = page(pages.NotFound);

const routePages = {
  "/about": About,
  "/past-works": PastWorks,
  "/gallery": Gallery,
  "/get-involved": GetInvolved,
  "/request-help": RequestHelp,
  "/donate": Donate,
  "/contact": Contact,
  "/privacy": Privacy,
};

/* Loads the page at `path` ahead, so React can take over its pre-built
   HTML in one go (src/main.jsx, src/entry-server.jsx). If React had to
   wait for the page's file midway, a change made in the meantime — like
   switching to the visitor's language — would no longer match the HTML. */
export function preloadPage(path) {
  if (path === "/") return Promise.resolve();
  return (routePages[path] ?? NotFound).preload();
}

function usePrefetchPages() {
  useEffect(() => {
    const load = () => Object.values(pages).forEach((p) => p().catch(() => {}));
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(load, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(load, 2500);
    return () => clearTimeout(id);
  }, []);
}

/* Switches a pre-built page to the visitor's language (LanguageProvider).
   It sits inside the <Suspense> below, which React takes over after the
   header: its effect runs only once the whole page is React's, so no part
   is still being compared with the English HTML when the language changes. */
function SettleLanguage() {
  const { settle } = useLang();
  useEffect(() => settle(), [settle]);
  return null;
}

export default function App() {
  usePrefetchPages();
  return (
    <>
      <ScrollToTop />
      <Navbar />
      {/* The footer waits with the page: shown before a page has loaded,
          it would be pushed down the screen when the page arrives. */}
      <Suspense fallback={<main id="main" className="min-h-screen" />}>
        <main id="main">
          {/* Adding a page? Also list its path in public/_redirects, which tells
              Netlify which URLs are real pages (200) and which are not (404). */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/past-works" element={<PastWorks />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/get-involved" element={<GetInvolved />} />
            <Route path="/request-help" element={<RequestHelp />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <SettleLanguage />
      </Suspense>
      <BackToTop />
    </>
  );
}
