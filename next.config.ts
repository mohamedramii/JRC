import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const PAGES = "about|services|certified-translation-amman|interpretation-services-jordan|visa-immigration-translation|military-interpretation-jordan|languages|faq|blog|contact";
const POSTS = "certified-translation-amman|military-interpreting-jordan|certified-translation-jordan";
const arQuery = [{ type: "query" as const, key: "lang", value: "ar" }];

const config: NextConfig = {
  trailingSlash: true,
  // The site root opens in the visitor's language, and the addresses the site had before
  // each language got its own (/about.html, /about.html?lang=ar …) still arrive.
  async redirects() {
    return [
      { source: "/", has: arQuery, destination: "/ar/", permanent: false },
      { source: "/", has: [{ type: "header", key: "accept-language", value: "ar.*" }], destination: "/ar/", permanent: false },
      { source: "/", destination: "/en/", permanent: false },
      { source: "/index.html", has: arQuery, destination: "/ar/", permanent: false },
      { source: "/index.html", destination: "/en/", permanent: false },
      { source: `/:page(${PAGES}).html`, has: arQuery, destination: "/ar/:page/", permanent: true },
      { source: `/:page(${PAGES}).html`, destination: "/en/:page/", permanent: true },
      { source: `/blog-:post(${POSTS}).html`, has: arQuery, destination: "/ar/blog/:post/", permanent: true },
      { source: `/blog-:post(${POSTS}).html`, destination: "/en/blog/:post/", permanent: true },
    ];
  },
};

export default withNextIntl(config);
