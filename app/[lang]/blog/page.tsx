import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import Sprite from "@/components/Sprite";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Enhance from "@/components/Enhance";
import JsonLd from "@/components/JsonLd";
import { buildMetadata, type PageInfo } from "@/lib/seo";
import type { Lang } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

const info: PageInfo = {
  "name": "blog",
  "page": "blog",
  "keywords": "Certified Translation in Amman, Military Interpretation Services in Jordan, Arabic–English Legal Translation, Document Translation for Embassies, Professional Interpretation Services, مكتب ترجمة معتمد في عمان, مكتب ترجمة معتمد للسفارات, مكتب ترجمة معتمد قريب مني",
  "ogImage": "/assets/share.jpg",
  "article": false
};

// What search engines read about this page (breadcrumbs, questions, service or article details).
// It repeats text shown on the page: when that text changes, change it here too.
const structuredData: Record<Lang, object[]> = {
  "en": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://jrc-translation.com/en/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": "https://jrc-translation.com/en/blog/"
        }
      ]
    }
  ],
  "ar": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "الرئيسية",
          "item": "https://jrc-translation.com/ar/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "المدونة",
          "item": "https://jrc-translation.com/ar/blog/"
        }
      ]
    }
  ]
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = await getTranslations({ locale: lang, namespace: "blog" });
  return buildMetadata({ ...info, title: t("metaTitle"), description: t("metaDescription") }, lang);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  setRequestLocale(lang);
  const t = await getTranslations({ locale: lang, namespace: "blog" });
  return (
    <>
      <Sprite />
      <Header lang={lang} page="blog" name="blog" />
      <main>
        <section className="page-hero relative bg-cover bg-center text-white pt-[110px] px-0 pb-[90px] [will-change:transform,background-position] [background-image:var(--img)] before:[content:''] before:absolute before:inset-0 before:[background:linear-gradient(90deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] ar:before:[background:linear-gradient(270deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] rtl:[background-image:var(--img-rtl)] max-900:[background-image:var(--img-sm)] max-900:rtl:[background-image:var(--img-rtl-sm)] max-640:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)] max-640:ar:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)]" style={{ "--img": "url('/assets/banner-blog-desk.webp')", "--img-rtl": "url('/assets/banner-blog-desk-rtl.webp')", "--img-sm": "url('/assets/banner-blog-desk-sm.webp')", "--img-rtl-sm": "url('/assets/banner-blog-desk-rtl-sm.webp')", backgroundPosition: "center 55%" } as React.CSSProperties}>
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto relative">
            <nav className="crumbs flex flex-wrap gap-[10px] text-[14px] text-gold opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.1s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]" aria-label="Breadcrumb">
              <Link className="text-[#c9d2ee] hover:text-blue" href={`/${lang}/`}>
                <span>{t("home")}</span>
              </Link>
              <span>/</span>
              <span>{t("blog")}</span>
            </nav>
            <h1 className="text-white text-[length:clamp(34px,5vw,54px)] mt-[10px] mx-0 mb-[12px] opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.25s] ar:leading-[1.45] ar:font-extrabold motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
              <span>{t("blog")}</span>
            </h1>
            <p className="text-[#e1e7f7] text-[20px] max-w-[640px] opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.4s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
              <span>{t("guidesAndInsightsOnCertified")}</span>
            </p>
          </div>
        </section>
        <section className="section py-[96px] px-0 max-640:py-[70px] max-640:px-0">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
            <div className="post-grid grid grid-cols-[repeat(3,1fr)] gap-[26px] max-1080:grid-cols-[repeat(2,1fr)] max-640:grid-cols-[1fr]">
              <article className="post-card bg-white rounded-card [box-shadow:var(--shadow-card)] overflow-hidden flex flex-col [transition:transform_.3s,box-shadow_.3s] hover:[box-shadow:rgba(11,22,64,.12)_0px_18px_40px]">
                <Link href={`/${lang}/blog/notarised-translation-jordan/`} className="post-card-img block aspect-[16/9] overflow-hidden">
                  <Image className="w-full h-full object-cover [transition:transform_.8s_cubic-bezier(.2,.7,.2,1)] [.post-card:hover_.post-card-img_&]:[transform:scale(1.05)]" src="/assets/blog/notarised-translation-jordan-sm.webp" alt={t("altRubberStampAndInk")} width={1280} height={720} sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 400px" />
                </Link>
                <div className="post-card-body pt-[24px] px-[26px] pb-[28px] flex flex-col gap-[10px] flex-1">
                  <time className="text-[14px] text-muted" dateTime="2026-11-10">
                    <span>{t("n10November2026")}</span>
                  </time>
                  <h2 className="text-[21px] leading-[1.35] ar:leading-[1.45] ar:font-extrabold">
                    <Link className="hover:text-blue" href={`/${lang}/blog/notarised-translation-jordan/`}>
                      <span>{t("notarisedTranslationInJordanWhat")}</span>
                    </Link>
                  </h2>
                  <p className="text-muted text-[16.5px] text-start">
                    <span>{t("notarisedTranslationGenerallyMeansThat")}</span>
                  </p>
                  <Link href={`/${lang}/blog/notarised-translation-jordan/`} className="post-more mt-auto inline-flex items-center gap-[8px] font-semibold text-blue">
                    <span>{t("readArticle")}</span>
                    <svg className="icon flip w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                      <use href="#i-arrow" />
                    </svg>
                  </Link>
                </div>
              </article>
              <article className="post-card bg-white rounded-card [box-shadow:var(--shadow-card)] overflow-hidden flex flex-col [transition:transform_.3s,box-shadow_.3s] hover:[box-shadow:rgba(11,22,64,.12)_0px_18px_40px]">
                <Link href={`/${lang}/blog/immigration-visa-document-translation/`} className="post-card-img block aspect-[16/9] overflow-hidden">
                  <Image className="w-full h-full object-cover [transition:transform_.8s_cubic-bezier(.2,.7,.2,1)] [.post-card:hover_.post-card-img_&]:[transform:scale(1.05)]" src="/assets/blog/immigration-visa-translation-sm.webp" alt={t("altTwoPassportsOnApplication")} width={1280} height={720} sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 400px" />
                </Link>
                <div className="post-card-body pt-[24px] px-[26px] pb-[28px] flex flex-col gap-[10px] flex-1">
                  <time className="text-[14px] text-muted" dateTime="2026-11-10">
                    <span>{t("n10November2026")}</span>
                  </time>
                  <h2 className="text-[21px] leading-[1.35] ar:leading-[1.45] ar:font-extrabold">
                    <Link className="hover:text-blue" href={`/${lang}/blog/immigration-visa-document-translation/`}>
                      <span>{t("documentTranslationForImmigrationAnd")}</span>
                    </Link>
                  </h2>
                  <p className="text-muted text-[16.5px] text-start">
                    <span>{t("immigrationAndVisaApplicationsOften")}</span>
                  </p>
                  <Link href={`/${lang}/blog/immigration-visa-document-translation/`} className="post-more mt-auto inline-flex items-center gap-[8px] font-semibold text-blue">
                    <span>{t("readArticle")}</span>
                    <svg className="icon flip w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                      <use href="#i-arrow" />
                    </svg>
                  </Link>
                </div>
              </article>
              <article className="post-card bg-white rounded-card [box-shadow:var(--shadow-card)] overflow-hidden flex flex-col [transition:transform_.3s,box-shadow_.3s] hover:[box-shadow:rgba(11,22,64,.12)_0px_18px_40px]">
                <Link href={`/${lang}/blog/accurate-financial-translation/`} className="post-card-img block aspect-[16/9] overflow-hidden">
                  <Image className="w-full h-full object-cover [transition:transform_.8s_cubic-bezier(.2,.7,.2,1)] [.post-card:hover_.post-card-img_&]:[transform:scale(1.05)]" src="/assets/blog/financial-translation-sm.webp" alt={t("altTranslatorCheckingFiguresOn")} width={1280} height={720} sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 400px" />
                </Link>
                <div className="post-card-body pt-[24px] px-[26px] pb-[28px] flex flex-col gap-[10px] flex-1">
                  <time className="text-[14px] text-muted" dateTime="2026-11-10">
                    <span>{t("n10November2026")}</span>
                  </time>
                  <h2 className="text-[21px] leading-[1.35] ar:leading-[1.45] ar:font-extrabold">
                    <Link className="hover:text-blue" href={`/${lang}/blog/accurate-financial-translation/`}>
                      <span>{t("theImportanceOfAccurateFinancial")}</span>
                    </Link>
                  </h2>
                  <p className="text-muted text-[16.5px] text-start">
                    <span>{t("financialDocumentsContainFiguresSpecialised")}</span>
                  </p>
                  <Link href={`/${lang}/blog/accurate-financial-translation/`} className="post-more mt-auto inline-flex items-center gap-[8px] font-semibold text-blue">
                    <span>{t("readArticle")}</span>
                    <svg className="icon flip w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                      <use href="#i-arrow" />
                    </svg>
                  </Link>
                </div>
              </article>
              <article className="post-card bg-white rounded-card [box-shadow:var(--shadow-card)] overflow-hidden flex flex-col [transition:transform_.3s,box-shadow_.3s] hover:[box-shadow:rgba(11,22,64,.12)_0px_18px_40px]">
                <Link href={`/${lang}/blog/certified-translation-amman/`} className="post-card-img block aspect-[16/9] overflow-hidden">
                  <Image className="w-full h-full object-cover [transition:transform_.8s_cubic-bezier(.2,.7,.2,1)] [.post-card:hover_.post-card-img_&]:[transform:scale(1.05)]" src="/assets/blog/certified-translation-amman-sm.webp" alt={t("altTranslatorReviewingAnOfficial")} width={1280} height={720} sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 400px" />
                </Link>
                <div className="post-card-body pt-[24px] px-[26px] pb-[28px] flex flex-col gap-[10px] flex-1">
                  <time className="text-[14px] text-muted" dateTime="2026-11-05">
                    <span>{t("n5November2026")}</span>
                  </time>
                  <h2 className="text-[21px] leading-[1.35] ar:leading-[1.45] ar:font-extrabold">
                    <Link className="hover:text-blue" href={`/${lang}/blog/certified-translation-amman/`}>
                      <span>{t("certifiedTranslationServicesInAmman")}</span>
                    </Link>
                  </h2>
                  <p className="text-muted text-[16.5px] text-start">
                    <span>{t("certifiedTranslationIsAnEssential")}</span>
                  </p>
                  <Link href={`/${lang}/blog/certified-translation-amman/`} className="post-more mt-auto inline-flex items-center gap-[8px] font-semibold text-blue">
                    <span>{t("readArticle")}</span>
                    <svg className="icon flip w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                      <use href="#i-arrow" />
                    </svg>
                  </Link>
                </div>
              </article>
              <article className="post-card bg-white rounded-card [box-shadow:var(--shadow-card)] overflow-hidden flex flex-col [transition:transform_.3s,box-shadow_.3s] hover:[box-shadow:rgba(11,22,64,.12)_0px_18px_40px]">
                <Link href={`/${lang}/blog/military-interpreting-jordan/`} className="post-card-img block aspect-[16/9] overflow-hidden">
                  <Image className="w-full h-full object-cover [transition:transform_.8s_cubic-bezier(.2,.7,.2,1)] [.post-card:hover_.post-card-img_&]:[transform:scale(1.05)]" src="/assets/blog/military-interpreting-jordan-sm.webp" alt={t("altMilitaryInterpreterWorkingWith")} width={1280} height={720} sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 400px" />
                </Link>
                <div className="post-card-body pt-[24px] px-[26px] pb-[28px] flex flex-col gap-[10px] flex-1">
                  <time className="text-[14px] text-muted" dateTime="2026-11-05">
                    <span>{t("n5November2026")}</span>
                  </time>
                  <h2 className="text-[21px] leading-[1.35] ar:leading-[1.45] ar:font-extrabold">
                    <Link className="hover:text-blue" href={`/${lang}/blog/military-interpreting-jordan/`}>
                      <span>{t("militaryInterpretingServicesInJordan")}</span>
                    </Link>
                  </h2>
                  <p className="text-muted text-[16.5px] text-start">
                    <span>{t("militaryEnvironmentsRequireAHigh")}</span>
                  </p>
                  <Link href={`/${lang}/blog/military-interpreting-jordan/`} className="post-more mt-auto inline-flex items-center gap-[8px] font-semibold text-blue">
                    <span>{t("readArticle")}</span>
                    <svg className="icon flip w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                      <use href="#i-arrow" />
                    </svg>
                  </Link>
                </div>
              </article>
              <article className="post-card bg-white rounded-card [box-shadow:var(--shadow-card)] overflow-hidden flex flex-col [transition:transform_.3s,box-shadow_.3s] hover:[box-shadow:rgba(11,22,64,.12)_0px_18px_40px]">
                <Link href={`/${lang}/blog/certified-translation-jordan/`} className="post-card-img block aspect-[16/9] overflow-hidden">
                  <Image className="w-full h-full object-cover [transition:transform_.8s_cubic-bezier(.2,.7,.2,1)] [.post-card:hover_.post-card-img_&]:[transform:scale(1.05)]" src="/assets/blog/certified-translation-jordan.webp" alt={t("altPassportAndAStamped")} width={1600} height={900} sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 400px" />
                </Link>
                <div className="post-card-body pt-[24px] px-[26px] pb-[28px] flex flex-col gap-[10px] flex-1">
                  <time className="text-[14px] text-muted" dateTime="2026-11-03">
                    <span>{t("n3November2026")}</span>
                  </time>
                  <h2 className="text-[21px] leading-[1.35] ar:leading-[1.45] ar:font-extrabold">
                    <Link className="hover:text-blue" href={`/${lang}/blog/certified-translation-jordan/`}>
                      <span>{t("whereToGetCertifiedTranslation")}</span>
                    </Link>
                  </h2>
                  <p className="text-muted text-[16.5px] text-start">
                    <span>{t("ifYouNeedToSubmit")}</span>
                  </p>
                  <Link href={`/${lang}/blog/certified-translation-jordan/`} className="post-more mt-auto inline-flex items-center gap-[8px] font-semibold text-blue">
                    <span>{t("readArticle")}</span>
                    <svg className="icon flip w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                      <use href="#i-arrow" />
                    </svg>
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
      <JsonLd data={structuredData[lang]} />
      <Enhance />
    </>
  );
}
