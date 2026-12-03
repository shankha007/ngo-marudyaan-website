import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App, { preloadPage } from "./App.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { pages } from "./data/pages.js";
import { LanguageProvider } from "./i18n/LanguageContext.jsx";
/* Fonts are served from this site (not Google Fonts), so the first paint
   does not wait for another server. They are "variable" fonts: one file
   holds every weight, so a page downloads one small file per script
   (Latin, Bengali, …) instead of one per weight, and only when it uses
   those letters. */
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/noto-sans-bengali/wght.css";
import "./index.css";

/* The build writes each page's content into its HTML (scripts/seo.mjs and
   src/entry-server.jsx), so search engines and visitors see it before any
   JavaScript runs. React then takes that HTML over ("hydrates" it) instead
   of drawing the page again. `npm run dev` has no pre-built HTML.
   The HTML names the page it was built for (data-page: a path, or "404").
   If that is not the page at this address — a server that answers unknown
   addresses with index.html — it is drawn afresh instead. */
const root = document.getElementById("root");
const built = root.dataset.page;
const here = location.pathname in pages ? location.pathname : "404";
const prebuilt = built === here;
if (built && !prebuilt) root.replaceChildren();

const app = (
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <LanguageProvider hydrating={prebuilt}>
          <App />
        </LanguageProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>
);

/* Loads this page's own file first, so React takes the HTML over in one
   pass (see preloadPage in App.jsx). If that fails, it is drawn afresh. */
if (prebuilt) {
  preloadPage(location.pathname).then(
    () => hydrateRoot(root, app),
    () => {
      root.replaceChildren();
      createRoot(root).render(app);
    },
  );
} else {
  createRoot(root).render(app);
}
