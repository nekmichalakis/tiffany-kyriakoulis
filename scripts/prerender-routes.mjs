import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { localizedPath, routes, seoBlock } from "../src/seoMeta.js";

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist");
const shellPath = path.join(dist, "index.html");
const shell = fs.readFileSync(shellPath, "utf8");

if (!shell.includes("<!--seo:start-->") || !shell.includes("<!--seo:end-->")) {
  throw new Error("dist/index.html is missing seo markers");
}

function apply(lang, pageId) {
  const htmlLang = lang === "el" ? "el" : "en";
  const withLang = shell.replace(
    /<html lang="[^"]*">/,
    `<html lang="${htmlLang}">`,
  );
  let replaced = false;
  const next = withLang.replace(
    /<!--seo:start-->[\s\S]*?<!--seo:end-->/,
    () => {
      replaced = true;
      return `<!--seo:start-->\n${seoBlock(lang, pageId)}\n    <!--seo:end-->`;
    },
  );
  if (!replaced) {
    throw new Error(`Failed to replace SEO block for ${lang} ${pageId}`);
  }
  return next;
}

for (const route of routes) {
  for (const lang of ["en", "el"]) {
    const urlPath = localizedPath(route.path, lang);
    const html = apply(lang, route.id);
    if (urlPath === "/") {
      fs.writeFileSync(shellPath, html);
      continue;
    }
    const dir = path.join(dist, urlPath.slice(1));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html);
  }
}
