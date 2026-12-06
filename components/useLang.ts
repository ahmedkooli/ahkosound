"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { langFromPath, type Lang } from "@/content/i18n";

export function useLang(): Lang {
  const lang = langFromPath(usePathname());
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return lang;
}
