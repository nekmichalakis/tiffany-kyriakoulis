export const SITE = "https://tiffanykyriakoulis.gr";

export const MAPS_URL =
  "https://www.google.com/maps/place/%CE%A8%CF%85%CF%87%CE%BF%CE%BB%CF%8C%CE%B3%CE%BF%CF%82+%CE%A4%CE%AF%CF%86%CE%B1%CE%BD%CF%85+%CE%9A%CF%85%CF%81%CE%B9%CE%B1%CE%BA%CE%BF%CF%8D%CE%BB%CE%B7+%2F+Psychologist+Tiffany+Kyriakoulis/@37.8559783,23.773608,17z/data=!3m1!4b1!4m6!3m5!1s0x14a1ed002b4a08af:0x5ca5db4f5395db7d!8m2!3d37.8559741!4d23.7761829!16s%2Fg%2F11wvkvl48y";

export const DOCTORANYTIME_URL =
  "https://www.doctoranytime.gr/en/d/psychologist-psychotherapist/kyriakouli-tifany";

export const routes = [
  { id: "home", path: "/" },
  { id: "about", path: "/about" },
  { id: "contact", path: "/contact" },
];

export const pages = {
  en: {
    home: {
      title: "Tiffany Kyriakoulis | Psychologist in Voula",
      description:
        "Bilingual psychologist and systemic psychotherapist in Voula. Sessions in English or Greek at Agamemnonos 12, and online.",
    },
    about: {
      title: "About Tiffany Kyriakoulis | Psychologist in Voula",
      description:
        "About Tiffany Kyriakoulis, a bilingual psychologist and systemic psychotherapist seeing clients in Voula and online.",
    },
    contact: {
      title: "Contact Tiffany Kyriakoulis | Psychologist in Voula",
      description:
        "Contact Tiffany Kyriakoulis, psychologist in Voula. Office at Agamemnonos 12, Voula 16673. Sessions in English or Greek, in person or online.",
    },
  },
  el: {
    home: {
      title: "Τίφανυ Κυριακούλη | Ψυχολόγος στη Βούλα",
      description:
        "Δίγλωσση ψυχολόγος και συστημική ψυχοθεραπεύτρια στη Βούλα. Συνεδρίες στα ελληνικά ή αγγλικά, Αγαμέμνονος 12, και διαδικτυακά.",
    },
    about: {
      title: "Βιογραφικό | Ψυχολόγος στη Βούλα",
      description:
        "Η Τίφανυ Κυριακούλη είναι ψυχολόγος και συστημική ψυχοθεραπεύτρια στη Βούλα. Συνεδρίες στα ελληνικά και αγγλικά.",
    },
    contact: {
      title: "Επικοινωνία | Ψυχολόγος στη Βούλα",
      description:
        "Επικοινωνία με την Τίφανυ Κυριακούλη, ψυχολόγο στη Βούλα. Γραφείο στην Αγαμέμνονος 12, Βούλα 16673. Συνεδρίες δια ζώσης και διαδικτυακά.",
    },
  },
};

export function normalizePath(pathname) {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

export function isGreekPath(pathname) {
  const path = normalizePath(pathname);
  return path === "/el" || path.startsWith("/el/");
}

export function localizedPath(path, lang) {
  const greek = lang === "el" || lang === "gr";
  if (!greek) return path;
  if (path === "/") return "/el";
  return `/el${path}`;
}

export function absoluteUrl(pathname) {
  const path = normalizePath(pathname);
  if (path === "/") return `${SITE}/`;
  return `${SITE}${path}/`;
}

export function pageIdFromPath(pathname) {
  const path = normalizePath(pathname);
  const bare = isGreekPath(path) ? path.slice(3) || "/" : path;
  if (bare === "/about") return "about";
  if (bare === "/contact") return "contact";
  return "home";
}

export function langFromPath(pathname) {
  return isGreekPath(pathname) ? "el" : "en";
}

export function siblingPath(pathname) {
  const path = normalizePath(pathname);
  if (isGreekPath(path)) {
    const rest = path.slice(3);
    return rest === "" ? "/" : rest;
  }
  if (path === "/") return "/el";
  return `/el${path}`;
}

export function routeById(pageId) {
  return routes.find((route) => route.id === pageId);
}

export function structuredData(lang, pageId) {
  const meta = pages[lang][pageId];
  const greek = lang === "el";

  return {
    "@context": "https://schema.org",
    "@type": "Psychologist",
    name: "Tiffany Kyriakoulis",
    alternateName: "Τίφανυ Κυριακούλη",
    url: absoluteUrl(localizedPath("/", lang)),
    image: `${SITE}/og.jpg`,
    jobTitle: greek
      ? "Ψυχολόγος / Συστημική Ψυχοθεραπεύτρια"
      : "Psychologist / Systemic Psychotherapist",
    description: meta.description,
    telephone: "+306978893314",
    email: "ynafette@hotmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: greek ? "Αγαμέμνονος 12" : "Agamemnonos 12",
      addressLocality: greek ? "Βούλα" : "Voula",
      postalCode: "16673",
      addressCountry: "GR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 37.8559741,
      longitude: 23.7761829,
    },
    areaServed: {
      "@type": "City",
      name: greek ? "Βούλα" : "Voula",
    },
    availableLanguage: ["English", "Greek"],
    sameAs: [MAPS_URL, DOCTORANYTIME_URL],
  };
}

function escapeAttr(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

export function seoBlock(lang, pageId) {
  const meta = pages[lang][pageId];
  const basePath = routeById(pageId).path;
  const canonical = absoluteUrl(localizedPath(basePath, lang));
  const title = escapeAttr(meta.title);
  const description = escapeAttr(meta.description);
  const ogLocale = lang === "el" ? "el_GR" : "en_GB";
  const ogLocaleAlt = lang === "el" ? "en_GB" : "el_GR";
  const json = JSON.stringify(structuredData(lang, pageId), null, 2).replace(
    /</g,
    "\\u003c",
  );

  return `    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonical}" />
    <link rel="alternate" hreflang="en" href="${absoluteUrl(localizedPath(basePath, "en"))}" />
    <link rel="alternate" hreflang="el" href="${absoluteUrl(localizedPath(basePath, "el"))}" />
    <link rel="alternate" hreflang="x-default" href="${absoluteUrl(localizedPath(basePath, "en"))}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${SITE}/og.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Tiffany Kyriakoulis" />
    <meta property="og:locale" content="${ogLocale}" />
    <meta property="og:locale:alternate" content="${ogLocaleAlt}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">
${json}
    </script>`;
}
