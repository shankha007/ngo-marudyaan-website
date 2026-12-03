/* Build only: renders one page of the app to HTML, for scripts/seo.mjs to
   write into that page's file. Must render the same tree as src/main.jsx,
   so React in the browser can take the HTML over. Always in English. */
import { StrictMode } from "react";
import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App, { preloadPage } from "./App.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { LanguageProvider } from "./i18n/LanguageContext.jsx";

export async function render(url) {
  // as in the browser (src/main.jsx), the page's own file is loaded first
  await preloadPage(url);
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <ErrorBoundary>
        <StaticRouter location={url}>
          <LanguageProvider hydrating>
            <App />
          </LanguageProvider>
        </StaticRouter>
      </ErrorBoundary>
    </StrictMode>,
  );
  let html = "";
  for await (const chunk of prelude) html += chunk;
  return html;
}
