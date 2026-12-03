import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { strings } from "./strings";

const STORAGE_KEY = "marudyaan-lang";
const LanguageContext = createContext(null);

function readInitialLang() {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "bn") return saved;
  } catch {
    /* private mode / storage blocked — fall through */
  }
  const nav = window.navigator?.language || "";
  return nav.toLowerCase().startsWith("bn") ? "bn" : "en";
}

/* `hydrating`: React is taking over a page's pre-built HTML, which is in
   English (scripts/seo.mjs). Every part must first render exactly that, so
   the page starts in English and switches to the visitor's language once
   React has taken all of it over — see <SettleLanguage> in App.jsx. */
export function LanguageProvider({ hydrating = false, children }) {
  const [lang, setLangState] = useState(() => (hydrating ? "en" : readInitialLang()));

  const settle = useCallback(() => {
    if (!hydrating) return;
    const wanted = readInitialLang();
    if (wanted !== "en") setLangState(wanted);
  }, [hydrating]);

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  /* remembered only when the visitor picks a language */
  const setLang = useCallback((next) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
    setLangState(next);
  }, []);

  /* UI label lookup: t("nav.home") */
  const t = useCallback(
    (key) => strings[lang]?.[key] ?? strings.en[key] ?? key,
    [lang],
  );

  /* Content lookup for { en, bn } objects: tr(program.title) */
  const tr = useCallback(
    (field) => {
      if (field == null) return "";
      if (typeof field === "string") return field;
      return field[lang] ?? field.en ?? "";
    },
    [lang],
  );

  const toggle = useCallback(() => setLang(lang === "en" ? "bn" : "en"), [lang, setLang]);

  const value = useMemo(
    () => ({ lang, setLang, toggle, t, tr, settle }),
    [lang, setLang, toggle, t, tr, settle],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}
