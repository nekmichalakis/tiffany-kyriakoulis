import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { isGreekPath } from "../seoMeta";

const LocaleSync = () => {
  const { pathname } = useLocation();
  const [, i18n] = useTranslation("global");

  useEffect(() => {
    const next = isGreekPath(pathname) ? "gr" : "en";
    if (i18n.language !== next) {
      i18n.changeLanguage(next);
    }
    window.scroll({ top: 0, left: 0 });
  }, [pathname, i18n]);

  return null;
};

export default LocaleSync;
