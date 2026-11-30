import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";
import Sprite from "@/components/Sprite";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AsideServices from "@/components/AsideServices";
import Enhance from "@/components/Enhance";
import JsonLd from "@/components/JsonLd";
import { buildMetadata, type PageInfo } from "@/lib/seo";
import type { Lang } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

const info: PageInfo = {
  "name": "military-interpretation-jordan",
  "page": "services",
  "keywords": "Military Interpretation Services in Jordan, military interpreters, defense interpretation Middle East, military training interpreters, ترجمة فورية عسكرية, مترجم عسكري, الترجمة العسكرية في الأردن",
  "ogImage": "/assets/hero-military-team.webp",
  "article": false
};

// What search engines read about this page (breadcrumbs, questions, service or article details).
// It repeats text shown on the page: when that text changes, change it here too.
const structuredData: Record<Lang, object[]> = {
  "en": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Military Interpretation",
      "alternateName": "خدمات الترجمة الفورية العسكرية",
      "serviceType": "Military Interpretation",
      "description": "Specialized military interpretation for training programs, exercises, meetings, and operational activities requiring clear communication and knowledge of military terminology.",
      "url": "https://jrc-translation.com/en/military-interpretation-jordan/",
      "areaServed": {
        "@type": "Country",
        "name": "Jordan"
      },
      "availableLanguage": [
        "ar",
        "en"
      ],
      "provider": {
        "@type": "ProfessionalService",
        "name": "Jordan River Center for Certified Translation (JRC)",
        "url": "https://jrc-translation.com/en/",
        "telephone": "+962776053228"
      }
    },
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Military & Defense Interpretation",
          "item": "https://jrc-translation.com/en/military-interpretation-jordan/"
        }
      ]
    }
  ],
  "ar": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "خدمات الترجمة الفورية العسكرية",
      "alternateName": "Military Interpretation",
      "serviceType": "Military Interpretation",
      "description": "ترجمة فورية عسكرية متخصصة للبرامج التدريبية والتمارين والاجتماعات والأنشطة العملياتية التي تتطلب تواصلاً واضحاً ومعرفة بالمصطلحات العسكرية.",
      "url": "https://jrc-translation.com/ar/military-interpretation-jordan/",
      "areaServed": {
        "@type": "Country",
        "name": "الأردن"
      },
      "availableLanguage": [
        "ar",
        "en"
      ],
      "provider": {
        "@type": "ProfessionalService",
        "name": "مركز نهر الأردن للترجمة المعتمدة",
        "url": "https://jrc-translation.com/ar/",
        "telephone": "+962776053228"
      }
    },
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "الترجمة الفورية العسكرية والدفاعية",
          "item": "https://jrc-translation.com/ar/military-interpretation-jordan/"
        }
      ]
    }
  ]
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = await getTranslations({ locale: lang, namespace: "militaryInterpretationJordan" });
  return buildMetadata({ ...info, title: t("metaTitle"), description: t("metaDescription") }, lang);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  setRequestLocale(lang);
  const t = await getTranslations({ locale: lang, namespace: "militaryInterpretationJordan" });
  return (
    <>
      <Sprite />
      <Header lang={lang} page="services" name="military-interpretation-jordan" />
      <main>
        <section className="page-hero relative bg-cover bg-center text-white pt-[110px] px-0 pb-[90px] [will-change:transform,background-position] [background-image:var(--img)] before:[content:''] before:absolute before:inset-0 before:[background:linear-gradient(90deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] ar:before:[background:linear-gradient(270deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] rtl:[background-image:var(--img-rtl)] max-900:[background-image:var(--img-sm)] max-900:rtl:[background-image:var(--img-rtl-sm)] max-640:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)] max-640:ar:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)]" style={{ "--img": "url('/assets/banner-military-field.webp')", "--img-rtl": "url('/assets/banner-military-field-rtl.webp')", "--img-sm": "url('/assets/banner-military-field-sm.webp')", "--img-rtl-sm": "url('/assets/banner-military-field-rtl-sm.webp')", backgroundPosition: "center 40%" } as React.CSSProperties}>
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto relative">
            <nav className="crumbs flex flex-wrap gap-[10px] text-[14px] text-gold opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.1s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]" aria-label="Breadcrumb">
              <Link className="text-[#c9d2ee] hover:text-blue" href={`/${lang}/`}>
                <span>{t("home")}</span>
              </Link>
              <span>/</span>
              <Link className="text-[#c9d2ee] hover:text-blue" href={`/${lang}/services/`}>
                <span>{t("ourServices")}</span>
              </Link>
              <span>/</span>
              <span>{t("militaryDefenseInterpretation")}</span>
            </nav>
            <div className="eyebrow inline-flex items-center gap-[10px] text-[14px] font-bold tracking-[.14em] uppercase text-gold mt-[14px] mx-0 mb-0 opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.25s] ar:tracking-[0px] ar:text-[17px] before:[content:''] before:w-[28px] before:h-[2px] before:bg-current motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
              <span>{t("militaryDefenseInterpretation")}</span>
            </div>
            <h1 className="text-white text-[length:clamp(34px,5vw,54px)] mt-[10px] mx-0 mb-[12px] opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.4s] ar:leading-[1.45] ar:font-extrabold motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
              <span>{t("yourTrustedPartnerForMilitary")}</span>
            </h1>
            <p className="text-[#e1e7f7] text-[20px] max-w-[640px] opacity-[0] [animation:fadeUp_.8s_cubic-bezier(.2,.7,.2,1)_forwards] motion-reduce:[animation:none] motion-reduce:opacity-[1]">
              <span>{t("specializedMilitaryInterpretationForTraining")}</span>
            </p>
            <div className="hero-ctas flex flex-wrap gap-[14px] mt-[28px] opacity-[0] [animation:fadeUp_.8s_cubic-bezier(.2,.7,.2,1)_forwards] motion-reduce:[animation:none] motion-reduce:opacity-[1]">
              <Link href={`/${lang}/contact/`} className="btn btn-quote btn-lg inline-flex items-center gap-[12px] py-[17px] px-[34px] rounded-[999px] font-bold text-[18px] [transition:transform_.2s,background_.2s,color_.2s,box-shadow_.2s] cursor-pointer [border:0px] [font-family:inherit] relative overflow-hidden isolate bg-brand-red text-white [box-shadow:rgba(225,29,46,.35)_0px_10px_26px] after:[content:''] after:absolute after:top-0 after:bottom-0 after:left-[-75%] after:w-[50%] after:z-[-1] after:[background:linear-gradient(120deg,transparent,rgba(255,255,255,.35),transparent)] after:[transform:skewX(-20deg)] after:[transition:left_.6s] after:pointer-events-none hover:after:left-[125%] rtl:after:left-auto rtl:after:right-[-75%] rtl:after:[transform:skewX(20deg)] rtl:after:[transition:right_.6s] rtl:hover:after:left-auto rtl:hover:after:right-[125%] hover:bg-[#c4142a] hover:[transform:translateY(-2px)] motion-reduce:after:hidden">
                <span>{t("requestInterpreters")}</span>
                <svg className="icon flip w-[1.3em] h-[1.3em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                  <use href="#i-arrow" />
                </svg>
              </Link>
              {" "}
              <a href="https://wa.me/962776053228" target="_blank" rel="noopener" className="btn btn-wa btn-lg inline-flex items-center gap-[12px] py-[17px] px-[34px] rounded-[999px] font-bold text-[18px] [transition:transform_.2s,background_.2s,color_.2s,box-shadow_.2s] cursor-pointer [border:0px] [font-family:inherit] relative overflow-hidden isolate bg-[#25d366] text-navy [box-shadow:rgba(37,211,102,.35)_0px_10px_26px] after:[content:''] after:absolute after:top-0 after:bottom-0 after:left-[-75%] after:w-[50%] after:z-[-1] after:[background:linear-gradient(120deg,transparent,rgba(255,255,255,.35),transparent)] after:[transform:skewX(-20deg)] after:[transition:left_.6s] after:pointer-events-none hover:after:left-[125%] rtl:after:left-auto rtl:after:right-[-75%] rtl:after:[transform:skewX(20deg)] rtl:after:[transition:right_.6s] rtl:hover:after:left-auto rtl:hover:after:right-[125%] hover:bg-[#1fc35c] hover:[transform:translateY(-2px)] motion-reduce:after:hidden">
                <svg className="icon icon-fill w-[1.3em] h-[1.3em] flex-[0_0_auto] fill-current stroke-none [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                  <use href="#s-wa" />
                </svg>
                <span>{t("chatOnWhatsapp")}</span>
              </a>
            </div>
          </div>
        </section>
        <section className="section py-[96px] px-0 max-640:py-[70px] max-640:px-0">
          <div className="container post-layout w-[min(1200px,100%_-_32px)] mx-auto grid grid-cols-[minmax(0px,1fr)_300px] gap-[48px] [align-items:start] max-960:grid-cols-[1fr]">
            <article className="service-page">
              <div className="post-body text-[18.5px] leading-[1.85] text-ink max-640:text-[17px]">
                <p className="mb-[18px]">{t("militaryAndOperationalSettingsRequire")}</p>
                <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("thisServiceIncludes")}</h2>
                <ul className="mt-0 mx-0 mb-[20px]">
                  <li className="relative ps-[22px] mb-[10px] before:[content:''] before:absolute before:start-0 before:top-[.75em] before:w-[7px] before:h-[7px] before:rounded-[50%] before:bg-blue">{t("provisionOfCertifiedSimultaneousAnd")}</li>
                  <li className="relative ps-[22px] mb-[10px] before:[content:''] before:absolute before:start-0 before:top-[.75em] before:w-[7px] before:h-[7px] before:rounded-[50%] before:bg-blue">{t("staffingOfSimultaneousAndConsecutive")}</li>
                  <li className="relative ps-[22px] mb-[10px] before:[content:''] before:absolute before:start-0 before:top-[.75em] before:w-[7px] before:h-[7px] before:rounded-[50%] before:bg-blue">{t("rapidDeploymentOfQualifiedMilitary")}</li>
                  <li className="relative ps-[22px] mb-[10px] before:[content:''] before:absolute before:start-0 before:top-[.75em] before:w-[7px] before:h-[7px] before:rounded-[50%] before:bg-blue">{t("interpretationServicesForTrainingPrograms")}</li>
                </ul>
                <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("militaryDefenseLawEnforcementLinguistic")}</h2>
                <p className="mb-[18px]">{t("jordanRiverCenterForCertified")}</p>
                <p className="mb-[18px]">{t("jrcDeliversProfessionalSimultaneousAnd")}</p>
                <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("pastPerformance")}</h2>
                <p className="mb-[18px]">{t("jordanRiverCenterForCertified2")}</p>
                <p className="mb-[18px]">{t("servicesHaveIncludedInterpreterRecruitment")}</p>
                <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("potentialProgramSupportDeploymentCapabilities")}</h2>
                <p className="mb-[18px]">{t("jrcIsPositionedToProvide")}</p>
              </div>
            </article>
            <aside className="post-aside sticky top-[100px] grid gap-[18px] max-960:static">
              <div className="aside-card bg-blue text-white rounded-card py-[28px] px-[24px] grid gap-[12px]">
                <h3 className="text-white text-[20px] ar:leading-[1.45]">
                  <span>{t("getAFreeQuote")}</span>
                </h3>
                <a className="aside-phone inline-flex items-center gap-[10px] justify-center text-[22px] font-extrabold text-white" href="tel:+962776053228">
                  <svg className="icon w-[36px] h-[36px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] p-[8px] rounded-[50%] bg-brand-red text-white">
                    <use href="#i-phone" />
                  </svg>
                  <span dir="ltr">+962-776053228</span>
                </a>
                {" "}
                <a href="https://wa.me/962776053228" target="_blank" rel="noopener" className="btn btn-wa btn-lg inline-flex items-center gap-[12px] py-[15px] px-[16px] rounded-[999px] font-bold text-[17px] [transition:transform_.2s,background_.2s,color_.2s,box-shadow_.2s] cursor-pointer [border:0px] [font-family:inherit] relative overflow-hidden isolate bg-[#25d366] text-navy [box-shadow:rgba(37,211,102,.35)_0px_10px_26px] justify-center whitespace-nowrap after:[content:''] after:absolute after:top-0 after:bottom-0 after:left-[-75%] after:w-[50%] after:z-[-1] after:[background:linear-gradient(120deg,transparent,rgba(255,255,255,.35),transparent)] after:[transform:skewX(-20deg)] after:[transition:left_.6s] after:pointer-events-none hover:after:left-[125%] rtl:after:left-auto rtl:after:right-[-75%] rtl:after:[transform:skewX(20deg)] rtl:after:[transition:right_.6s] rtl:hover:after:left-auto rtl:hover:after:right-[125%] hover:bg-[#1fc35c] hover:[transform:translateY(-2px)] motion-reduce:after:hidden">
                  <svg className="icon icon-fill w-[1.3em] h-[1.3em] flex-[0_0_auto] fill-current stroke-none [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#s-wa" />
                  </svg>
                  <span>{t("chatOnWhatsapp")}</span>
                </a>
                {" "}
                <Link href={`/${lang}/contact/`} className="btn btn-quote btn-lg inline-flex items-center gap-[12px] py-[15px] px-[16px] rounded-[999px] font-bold text-[17px] [transition:transform_.2s,background_.2s,color_.2s,box-shadow_.2s] cursor-pointer [border:0px] [font-family:inherit] relative overflow-hidden isolate bg-brand-red text-white [box-shadow:rgba(225,29,46,.35)_0px_10px_26px] justify-center whitespace-nowrap after:[content:''] after:absolute after:top-0 after:bottom-0 after:left-[-75%] after:w-[50%] after:z-[-1] after:[background:linear-gradient(120deg,transparent,rgba(255,255,255,.35),transparent)] after:[transform:skewX(-20deg)] after:[transition:left_.6s] after:pointer-events-none hover:after:left-[125%] rtl:after:left-auto rtl:after:right-[-75%] rtl:after:[transform:skewX(20deg)] rtl:after:[transition:right_.6s] rtl:hover:after:left-auto rtl:hover:after:right-[125%] hover:bg-[#c4142a] hover:[transform:translateY(-2px)] motion-reduce:after:hidden">
                  <span>{t("requestInterpreters")}</span>
                </Link>
              </div>
              <AsideServices lang={lang} />
            </aside>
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
