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
  "name": "services",
  "page": "services",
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
          "name": "Our Services",
          "item": "https://jrc-translation.com/en/services/"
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
          "name": "خدماتنا",
          "item": "https://jrc-translation.com/ar/services/"
        }
      ]
    }
  ]
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = await getTranslations({ locale: lang, namespace: "services" });
  return buildMetadata({ ...info, title: t("metaTitle"), description: t("metaDescription") }, lang);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  setRequestLocale(lang);
  const t = await getTranslations({ locale: lang, namespace: "services" });
  return (
    <>
      <Sprite />
      <Header lang={lang} page="services" name="services" />
      <main>
        <section className="page-hero relative bg-cover bg-center text-white pt-[110px] px-0 pb-[90px] [will-change:transform,background-position] [background-image:var(--img)] before:[content:''] before:absolute before:inset-0 before:[background:linear-gradient(90deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] ar:before:[background:linear-gradient(270deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] rtl:[background-image:var(--img-rtl)] max-900:[background-image:var(--img-sm)] max-900:rtl:[background-image:var(--img-rtl-sm)] max-640:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)] max-640:ar:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)]" style={{ "--img": "url('/assets/banner-services-desk.webp')", "--img-rtl": "url('/assets/banner-services-desk-rtl.webp')", "--img-sm": "url('/assets/banner-services-desk-sm.webp')", "--img-rtl-sm": "url('/assets/banner-services-desk-rtl-sm.webp')", backgroundPosition: "center 50%" } as React.CSSProperties}>
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto relative">
            <nav className="crumbs flex flex-wrap gap-[10px] text-[14px] text-gold opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.1s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]" aria-label="Breadcrumb">
              <Link className="text-[#c9d2ee] hover:text-blue" href={`/${lang}/`}>
                <span>{t("home")}</span>
              </Link>
              <span>/</span>
              <span>{t("ourServices")}</span>
            </nav>
            <h1 className="text-white text-[length:clamp(34px,5vw,54px)] mt-[10px] mx-0 mb-[12px] opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.25s] ar:leading-[1.45] ar:font-extrabold motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
              <span>{t("ourServices")}</span>
            </h1>
            <p className="text-[#e1e7f7] text-[20px] max-w-[640px] opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.4s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
              <span>{t("certifiedLegalAndNotarizedTranslation")}</span>
            </p>
          </div>
        </section>
        <section className="section py-[96px] px-0 max-640:py-[70px] max-640:px-0" id="services">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
            <div className="section-head center reveal max-w-[720px] mb-[52px] text-center mx-auto">
              <div className="eyebrow inline-flex items-center gap-[10px] text-[14px] font-bold tracking-[.14em] uppercase text-brand-red mb-[14px] justify-center ar:tracking-[0px] ar:text-[17px] before:[content:''] before:w-[28px] before:h-[2px] before:bg-current">
                <span>{t("ourServices")}</span>
              </div>
              <h2 className="text-[length:clamp(28px,4vw,42px)] mb-[14px] text-navy ar:leading-[1.45] ar:font-extrabold">
                <span>{t("comprehensiveLanguageSolutionsToMeet")}</span>
              </h2>
              <p className="text-muted text-[19px] text-center">
                <span>{t("certifiedTranslationNotarizedDocumentsAnd")}</span>
              </p>
            </div>
            <div className="services-main grid grid-cols-[repeat(2,1fr)] gap-[26px] max-960:grid-cols-[1fr]">
              <article className="svc reveal bg-white rounded-card [box-shadow:var(--shadow-card)] pt-[36px] pr-[30px] pl-[30px] pb-[84px] relative overflow-hidden flex flex-col after:[content:''] after:absolute after:[inset-inline:0px] after:bottom-0 after:h-[4px] after:[background:linear-gradient(90deg,var(--blue),var(--blue))] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[transition:transform_.35s] rtl:after:[transform-origin:right_center] hover:after:[transform:scaleX(1)] [&:has(.svc-link:focus-visible)]:[outline:3px_solid_var(--red)] [&:has(.svc-link:focus-visible)]:[outline-offset:3px]">
                <div className="ico w-[64px] h-[64px] rounded-[16px] grid place-items-center [background:linear-gradient(135deg,var(--blue),var(--blue))] text-white mb-[22px] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                  <svg className="icon w-[30px] h-[30px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-stamp" />
                  </svg>
                </div>
                <h3 className="text-[22px] mb-[12px] ar:leading-[1.45]">
                  <Link className="svc-link before:[content:''] before:absolute before:inset-0 before:z-[1] focus-visible:[outline:none]" href={`/${lang}/certified-translation-amman/`}>
                    <span>{t("translation")}</span>
                  </Link>
                </h3>
                <p className="text-muted text-[16.5px] mb-[18px] text-start">
                  <span>{t("certifiedLegalTranslationNotarizedTranslation")}</span>
                </p>
                <ul className="check-list">
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("certifiedTranslationOfGovernmentPersonal")}</span>
                  </li>
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("swornAndCertifiedTranslationServices")}</span>
                  </li>
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("patentTranslationServices")}</span>
                  </li>
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("translationOfMilitaryDocumentsManuals")}</span>
                  </li>
                </ul>
                <span className="svc-go absolute bottom-[24px] end-[24px] w-[44px] h-[44px] rounded-[50%] grid place-items-center bg-bg-soft text-navy [transition:background_.2s,color_.2s,transform_.2s] [.svc:hover_&]:bg-brand-red [.svc:hover_&]:text-white [.svc:hover_&]:[transform:translateX(4px)] rtl:[.svc:hover_&]:[transform:translateX(-4px)]" aria-hidden="true">
                  <svg className="icon flip w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </article>
              <article className="svc reveal bg-white rounded-card [box-shadow:var(--shadow-card)] pt-[36px] pr-[30px] pl-[30px] pb-[84px] relative overflow-hidden flex flex-col after:[content:''] after:absolute after:[inset-inline:0px] after:bottom-0 after:h-[4px] after:[background:linear-gradient(90deg,var(--blue),var(--blue))] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[transition:transform_.35s] rtl:after:[transform-origin:right_center] hover:after:[transform:scaleX(1)] [&:has(.svc-link:focus-visible)]:[outline:3px_solid_var(--red)] [&:has(.svc-link:focus-visible)]:[outline-offset:3px]">
                <div className="ico w-[64px] h-[64px] rounded-[16px] grid place-items-center [background:linear-gradient(135deg,var(--blue),var(--blue))] text-white mb-[22px] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                  <svg className="icon w-[30px] h-[30px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-mic" />
                  </svg>
                </div>
                <h3 className="text-[22px] mb-[12px] ar:leading-[1.45]">
                  <Link className="svc-link before:[content:''] before:absolute before:inset-0 before:z-[1] focus-visible:[outline:none]" href={`/${lang}/interpretation-services-jordan/`}>
                    <span>{t("interpretation")}</span>
                  </Link>
                </h3>
                <ul className="check-list">
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("provisionOfCertifiedSimultaneousAnd")}</span>
                  </li>
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("assignmentOfQualifiedInterpretersWith")}</span>
                  </li>
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("interpretationServicesForConferencesMeetings")}</span>
                  </li>
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("professionalInterpretationServicesForGovernment")}</span>
                  </li>
                </ul>
                <span className="svc-go absolute bottom-[24px] end-[24px] w-[44px] h-[44px] rounded-[50%] grid place-items-center bg-bg-soft text-navy [transition:background_.2s,color_.2s,transform_.2s] [.svc:hover_&]:bg-brand-red [.svc:hover_&]:text-white [.svc:hover_&]:[transform:translateX(4px)] rtl:[.svc:hover_&]:[transform:translateX(-4px)]" aria-hidden="true">
                  <svg className="icon flip w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </article>
              <article className="svc featured reveal bg-blue rounded-card [box-shadow:var(--shadow-card)] pt-[36px] pr-[30px] pl-[30px] pb-[84px] relative overflow-hidden flex flex-col after:[content:''] after:absolute after:[inset-inline:0px] after:bottom-0 after:h-[4px] after:[background:linear-gradient(90deg,var(--blue),var(--blue))] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[transition:transform_.35s] rtl:after:[transform-origin:right_center] hover:after:[transform:scaleX(1)] [&:has(.svc-link:focus-visible)]:[outline:3px_solid_var(--red)] [&:has(.svc-link:focus-visible)]:[outline-offset:3px]">
                <span className="pill absolute top-[22px] end-[22px] bg-gold text-navy text-[11.5px] font-bold py-[4px] px-[10px] rounded-[99px] uppercase tracking-[.06em]">
                  <span>{t("specialty")}</span>
                </span>
                <div className="ico w-[64px] h-[64px] rounded-[16px] grid place-items-center [background:linear-gradient(135deg,var(--gold),#a8843f)] text-white mb-[22px] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                  <svg className="icon w-[30px] h-[30px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-shield" />
                  </svg>
                </div>
                <h3 className="text-[22px] mb-[12px] text-white ar:leading-[1.45]">
                  <Link className="svc-link before:[content:''] before:absolute before:inset-0 before:z-[1] focus-visible:[outline:none]" href={`/${lang}/military-interpretation-jordan/`}>
                    <span>{t("militaryDefenseInterpretation")}</span>
                  </Link>
                </h3>
                <ul className="check-list">
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-white before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-gold before:border-b-[2px] before:[border-bottom-style:solid] before:[transform:rotate(-45deg)]">
                    <span>{t("provisionOfCertifiedSimultaneousAnd2")}</span>
                  </li>
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-white before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-gold before:border-b-[2px] before:[border-bottom-style:solid] before:[transform:rotate(-45deg)]">
                    <span>{t("staffingOfSimultaneousAndConsecutive")}</span>
                  </li>
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-white before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-gold before:border-b-[2px] before:[border-bottom-style:solid] before:[transform:rotate(-45deg)]">
                    <span>{t("rapidDeploymentOfQualifiedMilitary")}</span>
                  </li>
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-white before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-gold before:border-b-[2px] before:[border-bottom-style:solid] before:[transform:rotate(-45deg)]">
                    <span>{t("interpretationServicesForTrainingPrograms")}</span>
                  </li>
                </ul>
                <span className="svc-go absolute bottom-[24px] end-[24px] w-[44px] h-[44px] rounded-[50%] grid place-items-center bg-[color:rgba(255,255,255,.12)] text-white [transition:background_.2s,color_.2s,transform_.2s] [.svc:hover_&]:[transform:translateX(4px)] rtl:[.svc:hover_&]:[transform:translateX(-4px)]" aria-hidden="true">
                  <svg className="icon flip w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </article>
              <article className="svc reveal bg-white rounded-card [box-shadow:var(--shadow-card)] pt-[36px] pr-[30px] pl-[30px] pb-[84px] relative overflow-hidden flex flex-col after:[content:''] after:absolute after:[inset-inline:0px] after:bottom-0 after:h-[4px] after:[background:linear-gradient(90deg,var(--blue),var(--blue))] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[transition:transform_.35s] rtl:after:[transform-origin:right_center] hover:after:[transform:scaleX(1)] [&:has(.svc-link:focus-visible)]:[outline:3px_solid_var(--red)] [&:has(.svc-link:focus-visible)]:[outline-offset:3px]" id="visa">
                <div className="ico w-[64px] h-[64px] rounded-[16px] grid place-items-center [background:linear-gradient(135deg,var(--blue),var(--blue))] text-white mb-[22px] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                  <svg className="icon w-[30px] h-[30px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-plane" />
                  </svg>
                </div>
                <h3 className="text-[22px] mb-[12px] ar:leading-[1.45]">
                  <Link className="svc-link before:[content:''] before:absolute before:inset-0 before:z-[1] focus-visible:[outline:none]" href={`/${lang}/visa-immigration-translation/`}>
                    <span>{t("visaImmigrationDocumentsTranslation")}</span>
                  </Link>
                </h3>
                <ul className="check-list">
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("translationAndPreparationOfVisa")}</span>
                  </li>
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("translationAndProcessingOfImmigration")}</span>
                  </li>
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("preparationOfUSVisa")}</span>
                  </li>
                </ul>
                <span className="svc-go absolute bottom-[24px] end-[24px] w-[44px] h-[44px] rounded-[50%] grid place-items-center bg-bg-soft text-navy [transition:background_.2s,color_.2s,transform_.2s] [.svc:hover_&]:bg-brand-red [.svc:hover_&]:text-white [.svc:hover_&]:[transform:translateX(4px)] rtl:[.svc:hover_&]:[transform:translateX(-4px)]" aria-hidden="true">
                  <svg className="icon flip w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </article>
              <article className="svc reveal bg-white rounded-card [box-shadow:var(--shadow-card)] pt-[36px] pr-[30px] pl-[30px] pb-[84px] relative overflow-hidden flex flex-col after:[content:''] after:absolute after:[inset-inline:0px] after:bottom-0 after:h-[4px] after:[background:linear-gradient(90deg,var(--blue),var(--blue))] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[transition:transform_.35s] rtl:after:[transform-origin:right_center] hover:after:[transform:scaleX(1)] [&:has(.svc-link:focus-visible)]:[outline:3px_solid_var(--red)] [&:has(.svc-link:focus-visible)]:[outline-offset:3px]" id="avsec">
                <div className="ico w-[64px] h-[64px] rounded-[16px] grid place-items-center [background:linear-gradient(135deg,var(--blue),var(--blue))] text-white mb-[22px] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                  <svg className="icon w-[30px] h-[30px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-cap" />
                  </svg>
                </div>
                <h3 className="text-[22px] mb-[12px] ar:leading-[1.45]">
                  <Link className="svc-link before:[content:''] before:absolute before:inset-0 before:z-[1] focus-visible:[outline:none]" href={`/${lang}/interpretation-avsec-qhse-training/`}>
                    <span>{t("aviationSecurityAvsecQhseTraining")}</span>
                  </Link>
                </h3>
                <ul className="check-list">
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("aviationSecurityInterpretation")}</span>
                  </li>
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("securitySafetyInterpretation")}</span>
                  </li>
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("qualityComplianceInterpretation")}</span>
                  </li>
                </ul>
                <span className="svc-go absolute bottom-[24px] end-[24px] w-[44px] h-[44px] rounded-[50%] grid place-items-center bg-bg-soft text-navy [transition:background_.2s,color_.2s,transform_.2s] [.svc:hover_&]:bg-brand-red [.svc:hover_&]:text-white [.svc:hover_&]:[transform:translateX(4px)] rtl:[.svc:hover_&]:[transform:translateX(-4px)]" aria-hidden="true">
                  <svg className="icon flip w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </article>
              <article className="svc reveal bg-white rounded-card [box-shadow:var(--shadow-card)] pt-[36px] pr-[30px] pl-[30px] pb-[84px] relative overflow-hidden flex flex-col after:[content:''] after:absolute after:[inset-inline:0px] after:bottom-0 after:h-[4px] after:[background:linear-gradient(90deg,var(--blue),var(--blue))] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[transition:transform_.35s] rtl:after:[transform-origin:right_center] hover:after:[transform:scaleX(1)] [&:has(.svc-link:focus-visible)]:[outline:3px_solid_var(--red)] [&:has(.svc-link:focus-visible)]:[outline-offset:3px]">
                <div className="ico w-[64px] h-[64px] rounded-[16px] grid place-items-center [background:linear-gradient(135deg,var(--blue),var(--blue))] text-white mb-[22px] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                  <svg className="icon w-[30px] h-[30px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-monitor" />
                  </svg>
                </div>
                <h3 className="text-[22px] mb-[12px] ar:leading-[1.45]">
                  <Link className="svc-link before:[content:''] before:absolute before:inset-0 before:z-[1] focus-visible:[outline:none]" href={`/${lang}/electronic-services/`}>
                    <span>{t("electronicServices")}</span>
                  </Link>
                </h3>
                <ul className="check-list">
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("fillingOutGovernmentApplicationsAnd")}</span>
                  </li>
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("inquiringAboutGovernmentTransactionsFollowing")}</span>
                  </li>
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("providingAssistanceWithTheSanad")}</span>
                  </li>
                  <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                    <span>{t("authenticatingOfficialDocumentsAndCertificates")}</span>
                  </li>
                </ul>
                <span className="svc-go absolute bottom-[24px] end-[24px] w-[44px] h-[44px] rounded-[50%] grid place-items-center bg-bg-soft text-navy [transition:background_.2s,color_.2s,transform_.2s] [.svc:hover_&]:bg-brand-red [.svc:hover_&]:text-white [.svc:hover_&]:[transform:translateX(4px)] rtl:[.svc:hover_&]:[transform:translateX(-4px)]" aria-hidden="true">
                  <svg className="icon flip w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </article>
            </div>
          </div>
        </section>
        <section className="section soft py-[96px] px-0 bg-white border-t [border-top-style:solid] border-t-line max-640:py-[70px] max-640:px-0" id="documents">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
            <div className="section-head center reveal max-w-[720px] mb-[52px] text-center mx-auto">
              <div className="eyebrow inline-flex items-center gap-[10px] text-[14px] font-bold tracking-[.14em] uppercase text-brand-red mb-[14px] justify-center ar:tracking-[0px] ar:text-[17px] before:[content:''] before:w-[28px] before:h-[2px] before:bg-current">
                <span>{t("documentsWeTranslate")}</span>
              </div>
              <h2 className="text-[length:clamp(28px,4vw,42px)] mb-[14px] text-navy ar:leading-[1.45] ar:font-extrabold">
                <span>{t("certifiedTranslationForEveryOfficial")}</span>
              </h2>
              <p className="text-muted text-[19px] text-center">
                <span>{t("fromCivilStatusRecordsTo")}</span>
              </p>
            </div>
            <div className="docs-filter reveal flex flex-wrap gap-[10px] justify-center mb-[36px]" role="group">
              <button type="button" className="active border-[1.5px] border-solid border-line bg-white rounded-[999px] py-[8px] px-[18px] [font-family:inherit] text-[14px] font-medium cursor-pointer text-ink [transition:.2s] [.docs-filter_&.active]:bg-blue [.docs-filter_&.active]:text-white [.docs-filter_&.active]:border-blue hover:bg-blue hover:text-white hover:border-blue" aria-pressed="true" data-filter="all">
                <span>{t("all")}</span>
              </button>
              {" "}
              <button className="border-[1.5px] border-solid border-line bg-white rounded-[999px] py-[8px] px-[18px] [font-family:inherit] text-[14px] font-medium cursor-pointer text-ink [transition:.2s] [.docs-filter_&.active]:bg-blue [.docs-filter_&.active]:text-white [.docs-filter_&.active]:border-blue hover:bg-blue hover:text-white hover:border-blue" type="button" aria-pressed="false" data-filter="personal">
                <span>{t("personalAndCivilStatus")}</span>
              </button>
              {" "}
              <button className="border-[1.5px] border-solid border-line bg-white rounded-[999px] py-[8px] px-[18px] [font-family:inherit] text-[14px] font-medium cursor-pointer text-ink [transition:.2s] [.docs-filter_&.active]:bg-blue [.docs-filter_&.active]:text-white [.docs-filter_&.active]:border-blue hover:bg-blue hover:text-white hover:border-blue" type="button" aria-pressed="false" data-filter="academic">
                <span>{t("academicAndEducational")}</span>
              </button>
              {" "}
              <button className="border-[1.5px] border-solid border-line bg-white rounded-[999px] py-[8px] px-[18px] [font-family:inherit] text-[14px] font-medium cursor-pointer text-ink [transition:.2s] hover:bg-blue hover:text-white hover:border-blue" type="button" aria-pressed="false" data-filter="legal">
                <span>{t("legalCivilCourtAndSharia")}</span>
              </button>
              {" "}
              <button className="border-[1.5px] border-solid border-line bg-white rounded-[999px] py-[8px] px-[18px] [font-family:inherit] text-[14px] font-medium cursor-pointer text-ink [transition:.2s] hover:bg-blue hover:text-white hover:border-blue" type="button" aria-pressed="false" data-filter="business">
                <span>{t("businessAndFinance")}</span>
              </button>
              {" "}
              <button className="border-[1.5px] border-solid border-line bg-white rounded-[999px] py-[8px] px-[18px] [font-family:inherit] text-[14px] font-medium cursor-pointer text-ink [transition:.2s] hover:bg-blue hover:text-white hover:border-blue" type="button" aria-pressed="false" data-filter="specialized">
                <span>{t("specialized")}</span>
              </button>
              {" "}
              <button className="border-[1.5px] border-solid border-line bg-white rounded-[999px] py-[8px] px-[18px] [font-family:inherit] text-[14px] font-medium cursor-pointer text-ink [transition:.2s] hover:bg-blue hover:text-white hover:border-blue" type="button" aria-pressed="false" data-filter="government">
                <span>{t("government")}</span>
              </button>
            </div>
            <div className="docs-grid grid grid-cols-[repeat(3,1fr)] gap-[20px] max-1080:grid-cols-[repeat(2,1fr)] max-640:grid-cols-[1fr]">
              <div className="doc bg-white border border-solid border-line rounded-card p-[26px] hover:[box-shadow:var(--shadow-card)] hover:border-transparent [&.hide]:hidden" data-cat="personal">
                <div className="doc-head flex gap-[14px] items-start mb-[14px]">
                  <div className="ico w-[44px] h-[44px] rounded-[10px] bg-[color:rgba(37,45,244,.08)] text-blue grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-users" />
                    </svg>
                  </div>
                  <h4 className="text-[18px] font-body font-bold">
                    <span>{t("civilStatusDocumentsTranslation")}</span>
                  </h4>
                </div>
                <ul>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("birthCertificates")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("passports")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("familyBooksFamilyRecords")}</span>
                  </li>
                </ul>
              </div>
              <div className="doc bg-white border border-solid border-line rounded-card p-[26px] hover:[box-shadow:var(--shadow-card)] hover:border-transparent [&.hide]:hidden" data-cat="academic">
                <div className="doc-head flex gap-[14px] items-start mb-[14px]">
                  <div className="ico w-[44px] h-[44px] rounded-[10px] bg-[color:rgba(37,45,244,.08)] text-blue grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-cap" />
                    </svg>
                  </div>
                  <h4 className="text-[18px] font-body font-bold">
                    <span>{t("academicAndEducationalDocumentTranslation")}</span>
                  </h4>
                </div>
                <ul>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfSchoolAndUniversity")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfAbstractsAndPostgraduate")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfMasterSAnd")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfScientificResearchPapers")}</span>
                  </li>
                </ul>
              </div>
              <div className="doc bg-white border border-solid border-line rounded-card p-[26px] hover:[box-shadow:var(--shadow-card)] hover:border-transparent [&.hide]:hidden" data-cat="legal">
                <div className="doc-head flex gap-[14px] items-start mb-[14px]">
                  <div className="ico w-[44px] h-[44px] rounded-[10px] bg-[color:rgba(37,45,244,.08)] text-blue grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-scale" />
                    </svg>
                  </div>
                  <h4 className="text-[18px] font-body font-bold">
                    <span>{t("translationAndNotarizationOfCivil")}</span>
                  </h4>
                </div>
                <ul>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("marriageAndDivorceCertificatesAnd")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("generalAndSpecialPowersOf")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationAndNotarizationOfPowers")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("judicialInvestigationDocumentsCourtJudgments")}</span>
                  </li>
                </ul>
              </div>
              <div className="doc bg-white border border-solid border-line rounded-card p-[26px] hover:[box-shadow:var(--shadow-card)] hover:border-transparent [&.hide]:hidden" data-cat="legal">
                <div className="doc-head flex gap-[14px] items-start mb-[14px]">
                  <div className="ico w-[44px] h-[44px] rounded-[10px] bg-[color:rgba(37,45,244,.08)] text-blue grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-pen" />
                    </svg>
                  </div>
                  <h4 className="text-[18px] font-body font-bold">
                    <span>{t("translationOfLegalAgreementsAnd")}</span>
                  </h4>
                </div>
                <ul>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("agreementsAndContracts")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("employmentContracts")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("partnershipAgreements")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("salePurchaseAndLeaseAgreements")}</span>
                  </li>
                </ul>
              </div>
              <div className="doc bg-white border border-solid border-line rounded-card p-[26px] hover:[box-shadow:var(--shadow-card)] hover:border-transparent [&.hide]:hidden" data-cat="legal">
                <div className="doc-head flex gap-[14px] items-start mb-[14px]">
                  <div className="ico w-[44px] h-[44px] rounded-[10px] bg-[color:rgba(37,45,244,.08)] text-blue grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-flag" />
                    </svg>
                  </div>
                  <h4 className="text-[18px] font-body font-bold">
                    <span>{t("internationalAgreementsAndTreaties")}</span>
                  </h4>
                </div>
                <ul>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfIntergovernmentalAgreementsAnd")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfMemorandaOfUnderstanding")}</span>
                  </li>
                </ul>
              </div>
              <div className="doc bg-white border border-solid border-line rounded-card p-[26px] hover:[box-shadow:var(--shadow-card)] hover:border-transparent [&.hide]:hidden" data-cat="business">
                <div className="doc-head flex gap-[14px] items-start mb-[14px]">
                  <div className="ico w-[44px] h-[44px] rounded-[10px] bg-[color:rgba(37,45,244,.08)] text-blue grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-chart" />
                    </svg>
                  </div>
                  <h4 className="text-[18px] font-body font-bold">
                    <span>{t("translationOfFinancialStatementsBudgets")}</span>
                  </h4>
                </div>
                <ul>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("financialStatementsAndBalanceSheets")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("budgetsAndAccountingReports")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("independentAuditorSReports")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("bankStatements")}</span>
                  </li>
                </ul>
              </div>
              <div className="doc bg-white border border-solid border-line rounded-card p-[26px] hover:[box-shadow:var(--shadow-card)] hover:border-transparent [&.hide]:hidden" data-cat="business">
                <div className="doc-head flex gap-[14px] items-start mb-[14px]">
                  <div className="ico w-[44px] h-[44px] rounded-[10px] bg-[color:rgba(37,45,244,.08)] text-blue grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-box" />
                    </svg>
                  </div>
                  <h4 className="text-[18px] font-body font-bold">
                    <span>{t("commercialAndCustomsDocumentTranslation")}</span>
                  </h4>
                </div>
                <ul>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfBillsOfLading")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfCustomsDocumentsAnd")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfCommercialInvoices")}</span>
                  </li>
                </ul>
              </div>
              <div className="doc bg-white border border-solid border-line rounded-card p-[26px] hover:[box-shadow:var(--shadow-card)] hover:border-transparent [&.hide]:hidden" data-cat="business">
                <div className="doc-head flex gap-[14px] items-start mb-[14px]">
                  <div className="ico w-[44px] h-[44px] rounded-[10px] bg-[color:rgba(37,45,244,.08)] text-blue grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-receipt" />
                    </svg>
                  </div>
                  <h4 className="text-[18px] font-body font-bold">
                    <span>{t("translationOfSocialSecurityAnd")}</span>
                  </h4>
                </div>
                <ul>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("socialSecurityStatementsAndRecords")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("incomeTaxDocumentsAndStatements")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("incomeStatements")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("taxReturns")}</span>
                  </li>
                </ul>
              </div>
              <div className="doc bg-white border border-solid border-line rounded-card p-[26px] hover:[box-shadow:var(--shadow-card)] hover:border-transparent [&.hide]:hidden" data-cat="specialized">
                <div className="doc-head flex gap-[14px] items-start mb-[14px]">
                  <div className="ico w-[44px] h-[44px] rounded-[10px] bg-[color:rgba(37,45,244,.08)] text-blue grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-shield" />
                    </svg>
                  </div>
                  <h4 className="text-[18px] font-body font-bold">
                    <span>{t("militaryDocumentTranslation")}</span>
                  </h4>
                </div>
                <ul>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfMilitaryManualsAnd")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfMilitaryTrainingMaterials")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfSpecializedTerminologyAnd")}</span>
                  </li>
                </ul>
              </div>
              <div className="doc bg-white border border-solid border-line rounded-card p-[26px] hover:[box-shadow:var(--shadow-card)] hover:border-transparent [&.hide]:hidden" data-cat="specialized">
                <div className="doc-head flex gap-[14px] items-start mb-[14px]">
                  <div className="ico w-[44px] h-[44px] rounded-[10px] bg-[color:rgba(37,45,244,.08)] text-blue grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-bulb" />
                    </svg>
                  </div>
                  <h4 className="text-[18px] font-body font-bold">
                    <span>{t("patentAndIntellectualPropertyTranslation")}</span>
                  </h4>
                </div>
                <ul>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfPatentsAndPatent")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfTechnicalSpecificationsClaims")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfIntellectualPropertyIp")}</span>
                  </li>
                </ul>
              </div>
              <div className="doc bg-white border border-solid border-line rounded-card p-[26px] hover:[box-shadow:var(--shadow-card)] hover:border-transparent [&.hide]:hidden" data-cat="specialized">
                <div className="doc-head flex gap-[14px] items-start mb-[14px]">
                  <div className="ico w-[44px] h-[44px] rounded-[10px] bg-[color:rgba(37,45,244,.08)] text-blue grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-monitor" />
                    </svg>
                  </div>
                  <h4 className="text-[18px] font-body font-bold">
                    <span>{t("websiteTranslation")}</span>
                  </h4>
                </div>
                <ul>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationAndLocalizationOfWebsite")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfCompanyAndE")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfSeoKeywordsPage")}</span>
                  </li>
                </ul>
              </div>
              <div className="doc bg-white border border-solid border-line rounded-card p-[26px] hover:[box-shadow:var(--shadow-card)] hover:border-transparent [&.hide]:hidden" data-cat="specialized">
                <div className="doc-head flex gap-[14px] items-start mb-[14px]">
                  <div className="ico w-[44px] h-[44px] rounded-[10px] bg-[color:rgba(37,45,244,.08)] text-blue grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-doc" />
                    </svg>
                  </div>
                  <h4 className="text-[18px] font-body font-bold">
                    <span>{t("translationOfCvsAndResumes")}</span>
                  </h4>
                </div>
                <ul>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfCvsAndResumes2")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("translationOfCoverLetters")}</span>
                  </li>
                </ul>
              </div>
              <div className="doc bg-white border border-solid border-line rounded-card p-[26px] hover:[box-shadow:var(--shadow-card)] hover:border-transparent [&.hide]:hidden" data-cat="government">
                <div className="doc-head flex gap-[14px] items-start mb-[14px]">
                  <div className="ico w-[44px] h-[44px] rounded-[10px] bg-[color:rgba(37,45,244,.08)] text-blue grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-home" />
                    </svg>
                  </div>
                  <h4 className="text-[18px] font-body font-bold">
                    <span>{t("departmentOfLandsAndSurvey")}</span>
                  </h4>
                </div>
                <ul>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("propertyOwnershipCertificatesLandRegistration")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("landAndRealEstateRecords")}</span>
                  </li>
                </ul>
              </div>
              <div className="doc bg-white border border-solid border-line rounded-card p-[26px] hover:[box-shadow:var(--shadow-card)] hover:border-transparent [&.hide]:hidden" data-cat="government">
                <div className="doc-head flex gap-[14px] items-start mb-[14px]">
                  <div className="ico w-[44px] h-[44px] rounded-[10px] bg-[color:rgba(37,45,244,.08)] text-blue grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-building" />
                    </svg>
                  </div>
                  <h4 className="text-[18px] font-body font-bold">
                    <span>{t("municipalAndGreaterAmmanMunicipality")}</span>
                  </h4>
                </div>
                <ul>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("professionalLicenses")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("workPermit")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("sitePlans")}</span>
                  </li>
                </ul>
              </div>
              <div className="doc bg-white border border-solid border-line rounded-card p-[26px] hover:[box-shadow:var(--shadow-card)] hover:border-transparent [&.hide]:hidden" data-cat="government">
                <div className="doc-head flex gap-[14px] items-start mb-[14px]">
                  <div className="ico w-[44px] h-[44px] rounded-[10px] bg-[color:rgba(37,45,244,.08)] text-blue grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-briefcase" />
                    </svg>
                  </div>
                  <h4 className="text-[18px] font-body font-bold">
                    <span>{t("ministryOfIndustryAndTrade")}</span>
                  </h4>
                </div>
                <ul>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("commercialRegistrationCertificates")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("tradeNameRegistrationCertificates")}</span>
                  </li>
                  <li className="text-[15.5px] text-muted py-[5px] px-0 border-t [border-top-style:dashed] border-t-line ps-[14px] relative before:[content:''] before:absolute before:start-0 before:top-[14px] before:w-[5px] before:h-[5px] before:rounded-[50%] before:bg-brand-red">
                    <span>{t("companyRegistrationCertificates")}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="section military py-[96px] px-0 [background:linear-gradient(rgba(37,45,244,.94),rgba(37,45,244,.94)),url('/assets/hero-3.webp')_center_center_/_cover_fixed] text-white max-960:[background-attachment:scroll] max-640:py-[70px] max-640:px-0" id="military">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
            <div className="military-grid grid grid-cols-[1fr_1fr] gap-[64px] items-center max-960:grid-cols-[1fr] max-960:gap-[36px]">
              <div className="military-media reveal from-start relative aspect-[3/2] rounded-card overflow-hidden [box-shadow:rgba(0,0,0,.35)_0px_30px_60px] after:[content:''] after:absolute after:inset-0 after:rounded-[inherit] after:[box-shadow:rgba(227,200,141,.45)_0px_0px_0px_3px_inset] after:pointer-events-none">
                <Image className="w-full h-full object-cover" src="/assets/military-sand-table-briefing.webp" sizes="(max-width: 960px) 100vw, 568px" alt={t("altMilitaryInterpreterExplainingA")} width={1536} height={1024} />
              </div>
              <div className="military-text reveal from-end">
                <div className="eyebrow inline-flex items-center gap-[10px] text-[14px] font-bold tracking-[.14em] uppercase text-white mb-[14px] ar:tracking-[0px] ar:text-[17px] before:[content:''] before:w-[28px] before:h-[2px] before:bg-current">
                  <span>{t("specialty")}</span>
                </div>
                <h2 className="text-white text-[length:clamp(30px,4vw,46px)] mb-[14px] ar:leading-[1.45] ar:font-extrabold">
                  <span>{t("militaryDefenseInterpretation")}</span>
                </h2>
                <p className="tagline text-white text-[length:clamp(19px,2.2vw,24px)] font-bold leading-[1.5] ps-[16px] border-s-[4px] [border-inline-start-style:solid] border-s-brand-red mb-[18px]">
                  <span>{t("yourTrustedPartnerForMilitary")}</span>
                </p>
                <p className="mb-[18px]">{t("jrcSpecializesInProvidingProfessional")}</p>
                <div className="military-ctas flex flex-wrap gap-[14px] mt-[10px]">
                  <Link href={`/${lang}/contact/`} className="btn btn-quote btn-lg inline-flex items-center gap-[12px] py-[17px] px-[34px] rounded-[999px] font-bold text-[18px] [transition:transform_.2s,background_.2s,color_.2s,box-shadow_.2s] cursor-pointer [border:0px] [font-family:inherit] relative overflow-hidden isolate bg-brand-red text-white [box-shadow:rgba(225,29,46,.35)_0px_10px_26px] after:[content:''] after:absolute after:top-0 after:bottom-0 after:left-[-75%] after:w-[50%] after:z-[-1] after:[background:linear-gradient(120deg,transparent,rgba(255,255,255,.35),transparent)] after:[transform:skewX(-20deg)] after:[transition:left_.6s] after:pointer-events-none hover:after:left-[125%] rtl:after:left-auto rtl:after:right-[-75%] rtl:after:[transform:skewX(20deg)] rtl:after:[transition:right_.6s] rtl:hover:after:left-auto rtl:hover:after:right-[125%] hover:bg-[#c4142a] hover:[transform:translateY(-2px)] motion-reduce:after:hidden">
                    <span>{t("requestInterpreters")}</span>
                    <svg className="icon flip w-[1.3em] h-[1.3em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                      <use href="#i-arrow" />
                    </svg>
                  </Link>
                  {" "}
                  <Link href={`/${lang}/military-interpretation-jordan/`} className="btn btn-ghost btn-lg inline-flex items-center gap-[12px] py-[17px] px-[34px] rounded-[999px] font-bold text-[18px] [transition:transform_.2s,background_.2s,color_.2s,box-shadow_.2s] cursor-pointer border-[1.5px] border-solid border-[color:rgba(255,255,255,.6)] [border-image-source:none] [border-image-slice:100%] [border-image-width:1] [border-image-outset:0] [border-image-repeat:stretch] [font-family:inherit] relative overflow-hidden isolate text-white after:[content:''] after:absolute after:top-0 after:bottom-0 after:left-[-75%] after:w-[50%] after:z-[-1] after:[background:linear-gradient(120deg,transparent,rgba(255,255,255,.35),transparent)] after:[transform:skewX(-20deg)] after:[transition:left_.6s] after:pointer-events-none hover:after:left-[125%] rtl:after:left-auto rtl:after:right-[-75%] rtl:after:[transform:skewX(20deg)] rtl:after:[transition:right_.6s] rtl:hover:after:left-auto rtl:hover:after:right-[125%] hover:bg-white hover:text-navy motion-reduce:after:hidden">
                    <span>{t("militaryInterpretation")}</span>
                    <svg className="icon flip w-[1.3em] h-[1.3em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                      <use href="#i-arrow" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section soft py-[96px] px-0 bg-white border-t [border-top-style:solid] border-t-line max-640:py-[70px] max-640:px-0" id="e-services">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
            <div className="section-head center reveal max-w-[720px] mb-[52px] text-center mx-auto">
              <h2 className="text-[length:clamp(28px,4vw,42px)] mb-[14px] text-navy ar:leading-[1.45] ar:font-extrabold">
                <span>{t("electronicServices")}</span>
              </h2>
            </div>
            <div className="svc eservices reveal bg-white rounded-card [box-shadow:var(--shadow-card)] pt-[36px] pr-[30px] pl-[30px] pb-[84px] relative overflow-hidden flex flex-col max-w-[1000px] mx-auto after:[content:''] after:absolute after:[inset-inline:0px] after:bottom-0 after:h-[4px] after:[background:linear-gradient(90deg,var(--blue),var(--blue))] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[transition:transform_.35s] rtl:after:[transform-origin:right_center] hover:after:[transform:scaleX(1)]">
              <ul className="check-list [columns:2] gap-x-[40px] max-960:[columns:1]">
                <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink [break-inside:avoid] before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                  <span>{t("fillingOutGovernmentApplicationsAnd")}</span>
                </li>
                <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink [break-inside:avoid] before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                  <span>{t("inquiringAboutGovernmentTransactionsFollowing")}</span>
                </li>
                <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink [break-inside:avoid] before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                  <span>{t("providingAssistanceWithTheSanad")}</span>
                </li>
                <li className="relative ps-[26px] mb-[9px] text-[16px] text-ink [break-inside:avoid] before:[content:''] before:absolute before:start-0 before:top-[.55em] before:w-[14px] before:h-[8px] before:border-l-[2px] before:[border-left-style:solid] before:border-l-blue before:border-b-[2px] before:[border-bottom-style:solid] before:border-b-blue before:[transform:rotate(-45deg)]">
                  <span>{t("authenticatingOfficialDocumentsAndCertificates")}</span>
                </li>
              </ul>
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
