import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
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
  "name": "languages",
  "page": "languages",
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
          "name": "Languages",
          "item": "https://jrc-translation.com/en/languages/"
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
          "name": "اللغات",
          "item": "https://jrc-translation.com/ar/languages/"
        }
      ]
    }
  ]
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = await getTranslations({ locale: lang, namespace: "languages" });
  return buildMetadata({ ...info, title: t("metaTitle"), description: t("metaDescription") }, lang);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  setRequestLocale(lang);
  const t = await getTranslations({ locale: lang, namespace: "languages" });
  return (
    <>
      <Sprite />
      <Header lang={lang} page="languages" name="languages" />
      <main>
        <section className="page-hero relative bg-cover bg-center text-white pt-[110px] px-0 pb-[90px] [will-change:transform,background-position] [background-image:var(--img)] before:[content:''] before:absolute before:inset-0 before:[background:linear-gradient(90deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] ar:before:[background:linear-gradient(270deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] rtl:[background-image:var(--img-rtl)] max-900:[background-image:var(--img-sm)] max-900:rtl:[background-image:var(--img-rtl-sm)] max-640:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)] max-640:ar:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)]" style={{ "--img": "url('/assets/banner-languages-meeting.webp')", "--img-rtl": "url('/assets/banner-languages-meeting-rtl.webp')", "--img-sm": "url('/assets/banner-languages-meeting-sm.webp')", "--img-rtl-sm": "url('/assets/banner-languages-meeting-rtl-sm.webp')", backgroundPosition: "center 45%" } as React.CSSProperties}>
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto relative">
            <nav className="crumbs flex flex-wrap gap-[10px] text-[14px] text-gold opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.1s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]" aria-label="Breadcrumb">
              <Link className="text-[#c9d2ee] hover:text-blue" href={`/${lang}/`}>
                <span>{t("home")}</span>
              </Link>
              <span>/</span>
              <span>{t("languages")}</span>
            </nav>
            <h1 className="text-white text-[length:clamp(34px,5vw,54px)] mt-[10px] mx-0 mb-[12px] opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.25s] ar:leading-[1.45] ar:font-extrabold motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
              <span>{t("languages")}</span>
            </h1>
            <p className="text-[#e1e7f7] text-[20px] max-w-[640px] opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.4s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
              <span>{t("arabicEnglishSpanishGermanKurdish")}</span>
            </p>
          </div>
        </section>
        <section className="section py-[96px] px-0 max-640:py-[70px] max-640:px-0" id="languages">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
            <div className="section-head center reveal max-w-[720px] mb-[52px] text-center mx-auto">
              <div className="eyebrow inline-flex items-center gap-[10px] text-[14px] font-bold tracking-[.14em] uppercase text-brand-red mb-[14px] justify-center ar:tracking-[0px] ar:text-[17px] before:[content:''] before:w-[28px] before:h-[2px] before:bg-current">
                <span>{t("languages")}</span>
              </div>
              <h2 className="text-[length:clamp(28px,4vw,42px)] mb-[14px] text-navy ar:leading-[1.45] ar:font-extrabold">
                <span>{t("languagesLanguagePairs")}</span>
              </h2>
              <p className="text-muted text-[19px] text-center">
                <span>{t("weProvideOurProfessionalTranslation")}</span>
              </p>
            </div>
            <div className="lang-grid flex flex-wrap justify-center gap-[18px] max-640:gap-[12px]">
              <div className="lang-card reveal flex-[0_1_calc(25%_-_13.5px)] min-w-[230px] flex flex-col justify-center gap-[16px] min-h-[150px] bg-white border-[1.5px] border-solid border-brand-red rounded-card py-[24px] px-[26px] font-bold text-navy [box-shadow:var(--shadow-card)] hover:border-brand-red max-640:basis-[calc(50%_-_6px)] max-640:min-w-0 max-640:min-h-0 max-640:p-[18px] max-640:gap-[12px]">
                <span className="lang-pair inline-flex flex-wrap items-center gap-[10px] text-[22px] text-muted max-640:text-[18px] max-640:gap-[6px]">
                  <span>{t("arabic")}</span>
                  <svg className="icon swap w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red [transition:transform_.45s]">
                    <use href="#i-swap" />
                  </svg>
                  <span>{t("english")}</span>
                </span>
              </div>
              <div className="lang-card reveal flex-[0_1_calc(25%_-_13.5px)] min-w-[230px] flex flex-col justify-center gap-[16px] min-h-[150px] bg-white border-[1.5px] border-solid border-brand-red rounded-card py-[24px] px-[26px] font-bold text-navy [box-shadow:var(--shadow-card)] hover:border-brand-red max-640:basis-[calc(50%_-_6px)] max-640:min-w-0 max-640:min-h-0 max-640:p-[18px] max-640:gap-[12px]">
                <span className="lang-pair inline-flex flex-wrap items-center gap-[10px] text-[22px] text-muted max-640:text-[18px] max-640:gap-[6px]">
                  <span>{t("arabic")}</span>
                  <svg className="icon swap w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red [transition:transform_.45s]">
                    <use href="#i-swap" />
                  </svg>
                  <span>{t("spanish")}</span>
                </span>
              </div>
              <div className="lang-card reveal flex-[0_1_calc(25%_-_13.5px)] min-w-[230px] flex flex-col justify-center gap-[16px] min-h-[150px] bg-white border-[1.5px] border-solid border-brand-red rounded-card py-[24px] px-[26px] font-bold text-navy [box-shadow:var(--shadow-card)] hover:border-brand-red max-640:basis-[calc(50%_-_6px)] max-640:min-w-0 max-640:min-h-0 max-640:p-[18px] max-640:gap-[12px]">
                <span className="lang-pair inline-flex flex-wrap items-center gap-[10px] text-[22px] text-muted max-640:text-[18px] max-640:gap-[6px]">
                  <span>{t("arabic")}</span>
                  <svg className="icon swap w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red [transition:transform_.45s]">
                    <use href="#i-swap" />
                  </svg>
                  <span>{t("german")}</span>
                </span>
              </div>
              <div className="lang-card reveal flex-[0_1_calc(25%_-_13.5px)] min-w-[230px] flex flex-col justify-center gap-[16px] min-h-[150px] bg-white border-[1.5px] border-solid border-brand-red rounded-card py-[24px] px-[26px] font-bold text-navy [box-shadow:var(--shadow-card)] hover:border-brand-red max-640:basis-[calc(50%_-_6px)] max-640:min-w-0 max-640:min-h-0 max-640:p-[18px] max-640:gap-[12px]">
                <span className="lang-pair inline-flex flex-wrap items-center gap-[10px] text-[22px] text-muted max-640:text-[18px] max-640:gap-[6px]">
                  <span>{t("kurdish")}</span>
                  <svg className="icon swap w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red [transition:transform_.45s]">
                    <use href="#i-swap" />
                  </svg>
                  <span>{t("english")}</span>
                </span>
              </div>
              <div className="lang-card reveal flex-[0_1_calc(25%_-_13.5px)] min-w-[230px] flex flex-col justify-center gap-[16px] min-h-[150px] bg-white border-[1.5px] border-solid border-brand-red rounded-card py-[24px] px-[26px] font-bold text-navy [box-shadow:var(--shadow-card)] hover:border-brand-red max-640:basis-[calc(50%_-_6px)] max-640:min-w-0 max-640:min-h-0 max-640:p-[18px] max-640:gap-[12px]">
                <span className="lang-pair inline-flex flex-wrap items-center gap-[10px] text-[22px] text-muted max-640:text-[18px] max-640:gap-[6px]">
                  <span>{t("bengali")}</span>
                  <svg className="icon swap w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red [transition:transform_.45s]">
                    <use href="#i-swap" />
                  </svg>
                  <span>{t("english")}</span>
                </span>
              </div>
              <div className="lang-card reveal flex-[0_1_calc(25%_-_13.5px)] min-w-[230px] flex flex-col justify-center gap-[16px] min-h-[150px] bg-white border-[1.5px] border-solid border-brand-red rounded-card py-[24px] px-[26px] font-bold text-navy [box-shadow:var(--shadow-card)] hover:border-brand-red max-640:basis-[calc(50%_-_6px)] max-640:min-w-0 max-640:min-h-0 max-640:p-[18px] max-640:gap-[12px]">
                <span className="lang-pair inline-flex flex-wrap items-center gap-[10px] text-[22px] text-muted max-640:text-[18px] max-640:gap-[6px]">
                  <span>{t("urdu")}</span>
                  <svg className="icon swap w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red [transition:transform_.45s]">
                    <use href="#i-swap" />
                  </svg>
                  <span>{t("english")}</span>
                </span>
              </div>
              <div className="lang-card more reveal flex-[0_1_calc(25%_-_13.5px)] min-w-[230px] flex flex-row justify-center gap-[16px] min-h-[150px] bg-blue border-[1.5px] border-solid border-blue rounded-card py-[24px] px-[26px] font-bold text-white [box-shadow:var(--shadow-card)] items-center text-[19px] hover:border-brand-red max-640:basis-[100%] max-640:min-w-0 max-640:min-h-0 max-640:p-[18px] max-640:gap-[12px] max-640:text-[17px]">
                <span>{t("otherLanguagesAvailableUponRequest")}</span>
              </div>
            </div>
          </div>
        </section>
        <section className="section soft py-[96px] px-0 bg-white border-t [border-top-style:solid] border-t-line max-640:py-[70px] max-640:px-0" id="industries">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
            <div className="section-head center reveal max-w-[720px] mb-[52px] text-center mx-auto">
              <div className="eyebrow inline-flex items-center gap-[10px] text-[14px] font-bold tracking-[.14em] uppercase text-brand-red mb-[14px] justify-center ar:tracking-[0px] ar:text-[17px] before:[content:''] before:w-[28px] before:h-[2px] before:bg-current">
                <span>{t("industries")}</span>
              </div>
              <h2 className="text-[length:clamp(28px,4vw,42px)] mb-[14px] text-navy ar:leading-[1.45] ar:font-extrabold">
                <span>{t("sectorsWeServe")}</span>
              </h2>
              <p className="text-muted text-[19px] text-center">
                <span>{t("weProvideSpecializedLanguageServices")}</span>
              </p>
            </div>
            <div className="ind-grid flex grid-cols-[repeat(4,1fr)] gap-[16px] flex-wrap justify-center max-1080:grid-cols-[repeat(2,1fr)] max-640:grid-cols-[1fr]">
              <div className="ind reveal relative py-[22px] px-[18px] rounded-card bg-white [box-shadow:var(--shadow-card)] overflow-hidden flex-[0_1_calc(20%_-_12.8px)] hover:[box-shadow:rgba(11,22,64,.12)_0px_18px_40px] before:[content:''] before:absolute before:[inset-inline:0px] before:top-0 before:h-[3px] before:[background:linear-gradient(90deg,var(--blue),var(--blue))] before:[transform:scaleX(0)] before:[transform-origin:left_center] before:[transition:transform_.35s] rtl:before:[transform-origin:right_center] hover:before:[transform:scaleX(1)] max-1080:basis-[calc(50%_-_8px)] max-640:basis-[100%]">
                <span className="bg-num [transition:color_.3s] absolute end-[16px] top-[8px] font-head text-[42px] font-bold text-[color:rgba(11,22,64,.05)] [.ind:hover_&]:text-[color:rgba(37,45,244,.14)] before:content-['01']" aria-hidden="true" />
                <div className="ico [transition:color_.3s] text-blue mb-[10px] [.ind:hover_&]:text-blue">
                  <svg className="icon w-[28px] h-[28px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-building" />
                  </svg>
                </div>
                <h3 className="[transition:color_.3s] text-[16px] font-body font-bold mb-[6px] min-h-[2.4em] max-640:min-h-0">
                  <span>{t("governmentMinistries")}</span>
                </h3>
                <p className="text-[14px] text-muted text-start">
                  <span>{t("officialDocumentsTreatiesAndMemoranda")}</span>
                </p>
              </div>
              <div className="ind reveal relative py-[22px] px-[18px] rounded-card bg-white [box-shadow:var(--shadow-card)] overflow-hidden flex-[0_1_calc(20%_-_12.8px)] hover:[box-shadow:rgba(11,22,64,.12)_0px_18px_40px] before:[content:''] before:absolute before:[inset-inline:0px] before:top-0 before:h-[3px] before:[background:linear-gradient(90deg,var(--blue),var(--blue))] before:[transform:scaleX(0)] before:[transform-origin:left_center] before:[transition:transform_.35s] rtl:before:[transform-origin:right_center] hover:before:[transform:scaleX(1)] max-1080:basis-[calc(50%_-_8px)] max-640:basis-[100%]">
                <span className="bg-num [transition:color_.3s] absolute end-[16px] top-[8px] font-head text-[42px] font-bold text-[color:rgba(11,22,64,.05)] [.ind:hover_&]:text-[color:rgba(37,45,244,.14)] before:content-['02']" aria-hidden="true" />
                <div className="ico [transition:color_.3s] text-blue mb-[10px] [.ind:hover_&]:text-blue">
                  <svg className="icon w-[28px] h-[28px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-globe" />
                  </svg>
                </div>
                <h3 className="[transition:color_.3s] text-[16px] font-body font-bold mb-[6px] min-h-[2.4em] max-640:min-h-0">
                  <span>{t("embassies")}</span>
                </h3>
                <p className="text-[14px] text-muted text-start">
                  <span>{t("visaImmigrationAndResidencyDocuments")}</span>
                </p>
              </div>
              <div className="ind reveal relative py-[22px] px-[18px] rounded-card bg-white [box-shadow:var(--shadow-card)] overflow-hidden flex-[0_1_calc(20%_-_12.8px)] hover:[box-shadow:rgba(11,22,64,.12)_0px_18px_40px] before:[content:''] before:absolute before:[inset-inline:0px] before:top-0 before:h-[3px] before:[background:linear-gradient(90deg,var(--blue),var(--blue))] before:[transform:scaleX(0)] before:[transform-origin:left_center] before:[transition:transform_.35s] rtl:before:[transform-origin:right_center] hover:before:[transform:scaleX(1)] max-1080:basis-[calc(50%_-_8px)] max-640:basis-[100%]">
                <span className="bg-num [transition:color_.3s] absolute end-[16px] top-[8px] font-head text-[42px] font-bold text-[color:rgba(11,22,64,.05)] [.ind:hover_&]:text-[color:rgba(37,45,244,.14)] before:content-['03']" aria-hidden="true" />
                <div className="ico [transition:color_.3s] text-blue mb-[10px] [.ind:hover_&]:text-blue">
                  <svg className="icon w-[28px] h-[28px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-scale" />
                  </svg>
                </div>
                <h3 className="[transition:color_.3s] text-[16px] font-body font-bold mb-[6px] min-h-[2.4em] max-640:min-h-0">
                  <span>{t("courtsLegalSector")}</span>
                </h3>
                <p className="text-[14px] text-muted text-start">
                  <span>{t("courtsNotaryPublicOfficesAnd")}</span>
                </p>
              </div>
              <div className="ind reveal relative py-[22px] px-[18px] rounded-card bg-white [box-shadow:var(--shadow-card)] overflow-hidden flex-[0_1_calc(20%_-_12.8px)] hover:[box-shadow:rgba(11,22,64,.12)_0px_18px_40px] before:[content:''] before:absolute before:[inset-inline:0px] before:top-0 before:h-[3px] before:[background:linear-gradient(90deg,var(--blue),var(--blue))] before:[transform:scaleX(0)] before:[transform-origin:left_center] before:[transition:transform_.35s] rtl:before:[transform-origin:right_center] hover:before:[transform:scaleX(1)] max-1080:basis-[calc(50%_-_8px)] max-640:basis-[100%]">
                <span className="bg-num [transition:color_.3s] absolute end-[16px] top-[8px] font-head text-[42px] font-bold text-[color:rgba(11,22,64,.05)] [.ind:hover_&]:text-[color:rgba(37,45,244,.14)] before:content-['04']" aria-hidden="true" />
                <div className="ico [transition:color_.3s] text-blue mb-[10px] [.ind:hover_&]:text-blue">
                  <svg className="icon w-[28px] h-[28px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-shield" />
                  </svg>
                </div>
                <h3 className="[transition:color_.3s] text-[16px] font-body font-bold mb-[6px] min-h-[2.4em] max-640:min-h-0">
                  <span>{t("militarySecurityDefenseSector")}</span>
                </h3>
                <p className="text-[14px] text-muted text-start">
                  <span>{t("provisionOfMilitaryInterpretersTo")}</span>
                </p>
              </div>
              <div className="ind reveal relative py-[22px] px-[18px] rounded-card bg-white [box-shadow:var(--shadow-card)] overflow-hidden flex-[0_1_calc(20%_-_12.8px)] hover:[box-shadow:rgba(11,22,64,.12)_0px_18px_40px] before:[content:''] before:absolute before:[inset-inline:0px] before:top-0 before:h-[3px] before:[background:linear-gradient(90deg,var(--blue),var(--blue))] before:[transform:scaleX(0)] before:[transform-origin:left_center] before:[transition:transform_.35s] rtl:before:[transform-origin:right_center] hover:before:[transform:scaleX(1)] max-1080:basis-[calc(50%_-_8px)] max-640:basis-[100%]">
                <span className="bg-num [transition:color_.3s] absolute end-[16px] top-[8px] font-head text-[42px] font-bold text-[color:rgba(11,22,64,.05)] [.ind:hover_&]:text-[color:rgba(37,45,244,.14)] before:content-['05']" aria-hidden="true" />
                <div className="ico [transition:color_.3s] text-blue mb-[10px] [.ind:hover_&]:text-blue">
                  <svg className="icon w-[28px] h-[28px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-briefcase" />
                  </svg>
                </div>
                <h3 className="[transition:color_.3s] text-[16px] font-body font-bold mb-[6px] min-h-[2.4em] max-640:min-h-0">
                  <span>{t("corporateCommercialSector")}</span>
                </h3>
                <p className="text-[14px] text-muted text-start">
                  <span>{t("weProvideTranslationServicesFor")}</span>
                </p>
              </div>
              <div className="ind reveal relative py-[22px] px-[18px] rounded-card bg-white [box-shadow:var(--shadow-card)] overflow-hidden flex-[0_1_calc(20%_-_12.8px)] hover:[box-shadow:rgba(11,22,64,.12)_0px_18px_40px] before:[content:''] before:absolute before:[inset-inline:0px] before:top-0 before:h-[3px] before:[background:linear-gradient(90deg,var(--blue),var(--blue))] before:[transform:scaleX(0)] before:[transform-origin:left_center] before:[transition:transform_.35s] rtl:before:[transform-origin:right_center] hover:before:[transform:scaleX(1)] max-1080:basis-[calc(50%_-_8px)] max-640:basis-[100%]">
                <span className="bg-num [transition:color_.3s] absolute end-[16px] top-[8px] font-head text-[42px] font-bold text-[color:rgba(11,22,64,.05)] [.ind:hover_&]:text-[color:rgba(37,45,244,.14)] before:content-['06']" aria-hidden="true" />
                <div className="ico [transition:color_.3s] text-blue mb-[10px] [.ind:hover_&]:text-blue">
                  <svg className="icon w-[28px] h-[28px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-handshake" />
                  </svg>
                </div>
                <h3 className="[transition:color_.3s] text-[16px] font-body font-bold mb-[6px] min-h-[2.4em] max-640:min-h-0">
                  <span>{t("ngosDevelopment")}</span>
                </h3>
                <p className="text-[14px] text-muted text-start">
                  <span>{t("programAndProjectDocumentationWorkshop")}</span>
                </p>
              </div>
              <div className="ind reveal relative py-[22px] px-[18px] rounded-card bg-white [box-shadow:var(--shadow-card)] overflow-hidden flex-[0_1_calc(20%_-_12.8px)] hover:[box-shadow:rgba(11,22,64,.12)_0px_18px_40px] before:[content:''] before:absolute before:[inset-inline:0px] before:top-0 before:h-[3px] before:[background:linear-gradient(90deg,var(--blue),var(--blue))] before:[transform:scaleX(0)] before:[transform-origin:left_center] before:[transition:transform_.35s] rtl:before:[transform-origin:right_center] hover:before:[transform:scaleX(1)] max-1080:basis-[calc(50%_-_8px)] max-640:basis-[100%]">
                <span className="bg-num [transition:color_.3s] absolute end-[16px] top-[8px] font-head text-[42px] font-bold text-[color:rgba(11,22,64,.05)] [.ind:hover_&]:text-[color:rgba(37,45,244,.14)] before:content-['07']" aria-hidden="true" />
                <div className="ico [transition:color_.3s] text-blue mb-[10px] [.ind:hover_&]:text-blue">
                  <svg className="icon w-[28px] h-[28px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-cap" />
                  </svg>
                </div>
                <h3 className="[transition:color_.3s] text-[16px] font-body font-bold mb-[6px] min-h-[2.4em] max-640:min-h-0">
                  <span>{t("educationResearch")}</span>
                </h3>
                <p className="text-[14px] text-muted text-start">
                  <span>{t("certificatesAcademicThesesAndResearch")}</span>
                </p>
              </div>
              <div className="ind reveal relative py-[22px] px-[18px] rounded-card bg-white [box-shadow:var(--shadow-card)] overflow-hidden flex-[0_1_calc(20%_-_12.8px)] hover:[box-shadow:rgba(11,22,64,.12)_0px_18px_40px] before:[content:''] before:absolute before:[inset-inline:0px] before:top-0 before:h-[3px] before:[background:linear-gradient(90deg,var(--blue),var(--blue))] before:[transform:scaleX(0)] before:[transform-origin:left_center] before:[transition:transform_.35s] rtl:before:[transform-origin:right_center] hover:before:[transform:scaleX(1)] max-1080:basis-[calc(50%_-_8px)] max-640:basis-[100%]">
                <span className="bg-num [transition:color_.3s] absolute end-[16px] top-[8px] font-head text-[42px] font-bold text-[color:rgba(11,22,64,.05)] [.ind:hover_&]:text-[color:rgba(37,45,244,.14)] before:content-['08']" aria-hidden="true" />
                <div className="ico [transition:color_.3s] text-blue mb-[10px] [.ind:hover_&]:text-blue">
                  <svg className="icon w-[28px] h-[28px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-users" />
                  </svg>
                </div>
                <h3 className="[transition:color_.3s] text-[16px] font-body font-bold mb-[6px] min-h-[2.4em] max-640:min-h-0">
                  <span>{t("individuals")}</span>
                </h3>
                <p className="text-[14px] text-muted text-start">
                  <span>{t("personalDocumentsOfficialRecordsCertificates")}</span>
                </p>
              </div>
              <div className="ind reveal relative py-[22px] px-[18px] rounded-card bg-white [box-shadow:var(--shadow-card)] overflow-hidden flex-[0_1_calc(20%_-_12.8px)] hover:[box-shadow:rgba(11,22,64,.12)_0px_18px_40px] before:[content:''] before:absolute before:[inset-inline:0px] before:top-0 before:h-[3px] before:[background:linear-gradient(90deg,var(--blue),var(--blue))] before:[transform:scaleX(0)] before:[transform-origin:left_center] before:[transition:transform_.35s] rtl:before:[transform-origin:right_center] hover:before:[transform:scaleX(1)] max-1080:basis-[calc(50%_-_8px)] max-640:basis-[100%]">
                <span className="bg-num [transition:color_.3s] absolute end-[16px] top-[8px] font-head text-[42px] font-bold text-[color:rgba(11,22,64,.05)] [.ind:hover_&]:text-[color:rgba(37,45,244,.14)] before:content-['09']" aria-hidden="true" />
                <div className="ico [transition:color_.3s] text-blue mb-[10px] [.ind:hover_&]:text-blue">
                  <svg className="icon w-[28px] h-[28px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-plane" />
                  </svg>
                </div>
                <h3 className="[transition:color_.3s] text-[16px] font-body font-bold mb-[6px] min-h-[2.4em] max-640:min-h-0">
                  <span>{t("aviationAviationSecurity")}</span>
                </h3>
                <p className="text-[14px] text-muted text-start">
                  <span>{t("specializedLanguageServicesForAviation")}</span>
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="section py-[96px] px-0 max-640:py-[70px] max-640:px-0">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
            <div className="cta-band reveal [background:linear-gradient(120deg,var(--blue)_0%,var(--blue)_100%)] text-white rounded-[20px] p-[54px] flex items-center justify-between gap-[30px] flex-wrap relative overflow-clip before:[content:''] before:absolute before:w-[360px] before:h-[360px] before:rounded-[50%] before:border-[50px] before:border-solid before:border-[color:rgba(255,255,255,.07)] before:end-[-100px] before:top-[-140px] max-640:py-[28px] max-640:px-[22px]">
              <div>
                <h2 className="text-white text-[length:clamp(24px,3.4vw,34px)] mb-[8px] ar:leading-[1.45] ar:font-extrabold">
                  <span>{t("lookingForACertifiedTranslation")}</span>
                </h2>
                <p className="text-[#e8f6fd]">
                  <span>{t("sendUsYourDocumentToday")}</span>
                </p>
              </div>
              <a href="https://wa.me/962776053228" target="_blank" rel="noopener" className="btn btn-wa btn-lg inline-flex items-center gap-[12px] py-[17px] px-[34px] rounded-[999px] font-bold text-[18px] [transition:transform_.2s,background_.2s,color_.2s,box-shadow_.2s] cursor-pointer [border:0px] [font-family:inherit] relative overflow-hidden isolate bg-[#25d366] text-navy [box-shadow:rgba(37,211,102,.35)_0px_10px_26px] after:[content:''] after:absolute after:top-0 after:bottom-0 after:left-[-75%] after:w-[50%] after:z-[-1] after:[background:linear-gradient(120deg,transparent,rgba(255,255,255,.35),transparent)] after:[transform:skewX(-20deg)] after:[transition:left_.6s] after:pointer-events-none hover:after:left-[125%] rtl:after:left-auto rtl:after:right-[-75%] rtl:after:[transform:skewX(20deg)] rtl:after:[transition:right_.6s] rtl:hover:after:left-auto rtl:hover:after:right-[125%] hover:bg-[#1fc35c] hover:[transform:translateY(-2px)] motion-reduce:after:hidden">
                <svg className="icon icon-fill w-[1.3em] h-[1.3em] flex-[0_0_auto] fill-current stroke-none [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                  <use href="#s-wa" />
                </svg>
                <span>{t("chatOnWhatsapp")}</span>
              </a>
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
