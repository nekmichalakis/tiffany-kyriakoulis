import { useCallback } from "react";
import { useLocation } from "react-router-dom";
import { isGreekPath, localizedPath } from "./seoMeta";

export function useLocalePath() {
  const { pathname } = useLocation();

  return useCallback(
    (path) => localizedPath(path, isGreekPath(pathname) ? "el" : "en"),
    [pathname],
  );
}
