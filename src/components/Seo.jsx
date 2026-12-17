import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  absoluteUrl,
  langFromPath,
  localizedPath,
  pageIdFromPath,
  pages,
  routeById,
  structuredData,
} from "../seoMeta";

function setAttr(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const lang = langFromPath(pathname);
    const pageId = pageIdFromPath(pathname);
    const meta = pages[lang][pageId];
    const basePath = routeById(pageId).path;
    const canonical = absoluteUrl(localizedPath(basePath, lang));

    document.title = meta.title;
    document.documentElement.lang = lang === "el" ? "el" : "en";
    setAttr('meta[name="description"]', "content", meta.description);
    setAttr('link[rel="canonical"]', "href", canonical);
    setAttr('link[rel="alternate"][hreflang="en"]', "href", absoluteUrl(localizedPath(basePath, "en")));
    setAttr('link[rel="alternate"][hreflang="el"]', "href", absoluteUrl(localizedPath(basePath, "el")));
    setAttr('link[rel="alternate"][hreflang="x-default"]', "href", absoluteUrl(localizedPath(basePath, "en")));
    setAttr('meta[property="og:url"]', "content", canonical);
    setAttr('meta[property="og:title"]', "content", meta.title);
    setAttr('meta[property="og:description"]', "content", meta.description);
    setAttr('meta[property="og:locale"]', "content", lang === "el" ? "el_GR" : "en_GB");
    setAttr(
      'meta[property="og:locale:alternate"]',
      "content",
      lang === "el" ? "en_GB" : "el_GR",
    );

    const ld = document.head.querySelector('script[type="application/ld+json"]');
    if (ld) ld.textContent = JSON.stringify(structuredData(lang, pageId));
  }, [pathname]);

  return null;
};

export default Seo;
