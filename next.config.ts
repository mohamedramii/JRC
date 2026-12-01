import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const PAGES = "about|services|certified-translation-amman|interpretation-services-jordan|visa-immigration-translation|military-interpretation-jordan|languages|faq|blog|contact";
const POSTS = "certified-translation-amman|military-interpreting-jordan|certified-translation-jordan";
const arQuery = [{ type: "query" as const, key: "lang", value: "ar" }];
const enQuery = [{ type: "query" as const, key: "lang", value: "en" }];

const config: NextConfig = {
  trailingSlash: true,
  // The site root opens in Arabic, and the addresses the site had before
  // each language got its own (/about.html, /about.html?lang=ar …) still arrive.
  async redirects() {
    return [
      { source: "/", has: enQuery, destination: "/en/", permanent: false },
      { source: "/", destination: "/ar/", permanent: false },
      { source: "/index.html", has: enQuery, destination: "/en/", permanent: false },
      { source: "/index.html", destination: "/ar/", permanent: false },
      { source: `/:page(${PAGES}).html`, has: arQuery, destination: "/ar/:page/", permanent: true },
      { source: `/:page(${PAGES}).html`, destination: "/en/:page/", permanent: true },
      { source: `/blog-:post(${POSTS}).html`, has: arQuery, destination: "/ar/blog/:post/", permanent: true },
      { source: `/blog-:post(${POSTS}).html`, destination: "/en/blog/:post/", permanent: true },
    ];
  },
};

export default withNextIntl(config);
