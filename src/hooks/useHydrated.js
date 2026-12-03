import { useSyncExternalStore } from "react";

/* false while React is taking over the page's pre-built HTML (and at
   build time, when that HTML is made), true from then on.

   The build writes every page's content into its HTML file
   (scripts/seo.mjs), and the browser must first render exactly that.
   Anything that can only be known in the browser — and any inline
   style, which the Content-Security-Policy blocks when it is written into
   the HTML — waits for this to be true. React then sets those styles from
   JavaScript, which the policy allows. On pages opened without pre-built
   HTML (moving between pages, `npm run dev`) it is true straight away. */
const subscribe = () => () => {};

export default function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
