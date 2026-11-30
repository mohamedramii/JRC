export const SITE = "https://jrc-translation.com";
export const LANGS = ["en", "ar"] as const;
export type Lang = (typeof LANGS)[number];
export const NAME: Record<Lang, string> = {
  en: "Jordan River Center for Certified Translation (JRC)",
  ar: "مركز نهر الأردن للترجمة المعتمدة",
};

// A page is known by the name its old .html file had: "index" is the home page and
// "blog-<post>" lives at /blog/<post>/.
export const slugOf = (name: string) => (name === "index" ? "" : name.startsWith("blog-") ? "blog/" + name.slice(5) : name);
export const pathOf = (lang: Lang, name: string) => `/${lang}/${slugOf(name) ? slugOf(name) + "/" : ""}`;
