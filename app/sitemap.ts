import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/pages";
import { LANGS, SITE, pathOf } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGES.flatMap((name) =>
    LANGS.map((lang) => ({
      url: SITE + pathOf(lang, name),
      lastModified,
      alternates: { languages: { en: SITE + pathOf("en", name), ar: SITE + pathOf("ar", name), "x-default": SITE + pathOf("en", name) } },
    })),
  );
}
