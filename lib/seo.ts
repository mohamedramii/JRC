import type { Metadata } from "next";
import { NAME, SITE, pathOf, type Lang } from "./site";

export type PageInfo = {
  name: string;
  page: string;
  keywords?: string;
  ogImage: string;
  article: boolean;
};

// title and description come from the page's messages (metaTitle, metaDescription)
export function buildMetadata(info: PageInfo & { title: string; description: string }, lang: Lang): Metadata {
  const url = SITE + pathOf(lang, info.name);
  return {
    title: info.title,
    description: info.description,
    keywords: info.keywords,
    alternates: {
      canonical: url,
      languages: { en: SITE + pathOf("en", info.name), ar: SITE + pathOf("ar", info.name), "x-default": SITE + pathOf("ar", info.name) },
    },
    openGraph: {
      type: info.article ? "article" : "website",
      siteName: NAME[lang],
      title: info.title,
      description: info.description,
      images: [SITE + info.ogImage],
      url,
      locale: lang === "ar" ? "ar_JO" : "en_US",
      alternateLocale: lang === "ar" ? "en_US" : "ar_JO",
    },
  };
}

// The centre's details for search engines, on every page of both languages
export function organisation(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: NAME.en,
    alternateName: NAME.ar,
    url: SITE + pathOf(lang, "index"),
    logo: SITE + "/assets/logo.png",
    telephone: "+962776053228",
    email: "info@jrc-translation.com",
    foundingDate: "2017",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Queen Rania Al Abdullah Street, Opposite North Amman Court, Building 349, Akawi & Badad Commercial Complex, Office 102, 1st Floor",
      addressLocality: "Al Jubaiha, Amman",
      postalCode: "11941",
      addressCountry: "JO",
    },
    hasMap: "https://maps.app.goo.gl/UBt6GQNepTBSjN7G9",
    sameAs: [
      "https://www.facebook.com/jrctranslation/",
      "https://www.instagram.com/jrctranslation/",
      "https://www.linkedin.com/company/jordan-river-center-for-certified-translation/home/",
    ],
  };
}
