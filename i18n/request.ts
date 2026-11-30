import { getRequestConfig } from "next-intl/server";
import { LANGS, type Lang } from "@/lib/site";

// The texts of the site live in messages/en.json and messages/ar.json and are read on the server only.
export default getRequestConfig(async ({ locale, requestLocale }) => {
  const asked = locale ?? (await requestLocale);
  const lang: Lang = LANGS.includes(asked as Lang) ? (asked as Lang) : "en";
  return { locale: lang, messages: (await import(`../messages/${lang}.json`)).default };
});
