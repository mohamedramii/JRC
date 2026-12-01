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
  "name": "about",
  "page": "about",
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
          "name": "About Us",
          "item": "https://jrc-translation.com/en/about/"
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
          "name": "من نحن",
          "item": "https://jrc-translation.com/ar/about/"
        }
      ]
    }
  ]
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = await getTranslations({ locale: lang, namespace: "about" });
  return buildMetadata({ ...info, title: t("metaTitle"), description: t("metaDescription") }, lang);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  setRequestLocale(lang);
  const t = await getTranslations({ locale: lang, namespace: "about" });
  return (
    <>
      <Sprite />
      <Header lang={lang} page="about" name="about" />
      <main>
        <section className="page-hero relative bg-cover bg-center text-white pt-[110px] px-0 pb-[90px] [will-change:transform,background-position] [background-image:var(--img)] before:[content:''] before:absolute before:inset-0 before:[background:linear-gradient(90deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] ar:before:[background:linear-gradient(270deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] rtl:[background-image:var(--img-rtl)] max-900:[background-image:var(--img-sm)] max-900:rtl:[background-image:var(--img-rtl-sm)] max-640:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)] max-640:ar:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)]" style={{ "--img": "url('/assets/banner-about-team.webp')", "--img-rtl": "url('/assets/banner-about-team-rtl.webp')", "--img-sm": "url('/assets/banner-about-team-sm.webp')", "--img-rtl-sm": "url('/assets/banner-about-team-rtl-sm.webp')", backgroundPosition: "center 45%" } as React.CSSProperties}>
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto relative">
            <nav className="crumbs flex flex-wrap gap-[10px] text-[14px] text-gold opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.1s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]" aria-label="Breadcrumb">
              <Link className="text-[#c9d2ee] hover:text-blue" href={`/${lang}/`}>
                <span>{t("home")}</span>
              </Link>
              <span>/</span>
              <span>{t("aboutUs")}</span>
            </nav>
            <h1 className="text-white text-[length:clamp(34px,5vw,54px)] mt-[10px] mx-0 mb-[12px] opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.25s] ar:leading-[1.45] ar:font-extrabold motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
              <span>{t("aboutUs")}</span>
            </h1>
            <p className="text-[#e1e7f7] text-[20px] max-w-[640px] opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.4s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
              <span>{t("aFullyLicensedCertifiedTranslation")}</span>
            </p>
          </div>
        </section>
        <section className="section py-[96px] px-0 max-640:py-[70px] max-640:px-0" id="about">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
            <div className="about-grid grid grid-cols-[1fr_1.1fr] gap-[64px] items-stretch max-960:grid-cols-[1fr]">
              <div className="about-media reveal relative min-h-[440px] rounded-card [box-shadow:var(--shadow-card)] overflow-hidden max-960:min-h-0 max-960:aspect-[16/10]">
                <Image className="absolute inset-0 w-full h-full object-cover [transition:transform_1.2s_cubic-bezier(.2,.7,.2,1)]" style={{ objectPosition: "61% center" }} src="/assets/about-translation.webp" alt={t("altGlobeOfWorldFlags")} width={1100} height={606} sizes="(max-width: 960px) 100vw, 600px" />
              </div>
              <div className="about-text reveal">
                <div className="eyebrow inline-flex items-center gap-[10px] text-[14px] font-bold tracking-[.14em] uppercase text-brand-red mb-[14px] ar:tracking-[0px] ar:text-[17px] before:[content:''] before:w-[28px] before:h-[2px] before:bg-current">
                  <span>{t("aboutUs2")}</span>
                </div>
                <h2 className="text-[length:clamp(28px,4vw,40px)] mb-[20px] ar:leading-[1.45] ar:font-extrabold">
                  <span>{t("certifiedLegalTranslationAtThe")}</span>
                </h2>
                <h3 className="text-[length:clamp(19px,2.2vw,24px)] mb-[14px] ar:leading-[1.45]">
                  <span>{t("whyChooseJordanRiverCenter")}</span>
                </h3>
                <div>
                  <p className="text-muted mb-[16px]">{t("atJordanRiverCenterFor")}</p>
                  <p className="text-muted mb-[16px]">{t("sinceOurEstablishmentIn2017")}</p>
                  <p className="text-muted mb-[16px]">{t("guidedByTheHighestStandards")}</p>
                  <p className="text-muted mb-[16px]">{t("ourServicesIncludeCertifiedWritten")}</p>
                  <p className="highlight text-ink! mb-[16px] bg-bg-soft border-s-[4px] [border-inline-start-style:solid] border-s-blue py-[18px] px-[22px] rounded-[10px] mt-[24px] mr-0 ml-0">{t("aKeyStrengthOfJrc")}</p>
                  <p className="text-muted mb-[16px]">{t("atJordanRiverCenterFor2")}</p>
                  <p className="text-muted mb-[16px]">{t("withACommitmentToDelivering")}</p>
                </div>
                <Link href={`/${lang}/services/`} className="btn btn-primary inline-flex items-center gap-[10px] py-[14px] px-[28px] rounded-[999px] font-semibold text-[15px] [transition:transform_.2s,background_.2s,color_.2s,box-shadow_.2s] cursor-pointer [border:0px] [font-family:inherit] relative overflow-hidden isolate bg-blue text-white [box-shadow:rgba(11,22,64,.25)_0px_8px_22px] mt-[8px] after:[content:''] after:absolute after:top-0 after:bottom-0 after:left-[-75%] after:w-[50%] after:z-[-1] after:[background:linear-gradient(120deg,transparent,rgba(255,255,255,.35),transparent)] after:[transform:skewX(-20deg)] after:[transition:left_.6s] after:pointer-events-none hover:after:left-[125%] rtl:after:left-auto rtl:after:right-[-75%] rtl:after:[transform:skewX(20deg)] rtl:after:[transition:right_.6s] rtl:hover:after:left-auto rtl:hover:after:right-[125%] hover:bg-blue hover:[transform:translateY(-2px)] motion-reduce:after:hidden">
                  <span>{t("exploreOurServices")}</span>
                  <svg className="icon flip w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
              </div>
            </div>
            <div className="vm-grid grid grid-cols-[1fr_1fr] gap-[26px] mt-[80px] max-960:grid-cols-[1fr]">
              <div className="vm-card reveal bg-blue text-white p-[38px] rounded-card relative overflow-hidden border border-solid border-transparent hover:border-[color:rgba(37,45,244,.35)] hover:[box-shadow:rgba(11,22,64,.28)_0px_22px_50px] before:[content:''] before:absolute before:w-[200px] before:h-[200px] before:rounded-[50%] before:border-[30px] before:border-solid before:border-[color:rgba(37,45,244,.08)] before:top-[-60px] before:end-[-60px] before:[transition:transform_.6s,border-color_.6s] hover:before:border-[color:rgba(37,45,244,.14)]">
                <div className="vm-icon w-[54px] h-[54px] rounded-[12px] bg-[color:rgba(201,164,92,.15)] text-gold grid place-items-center mb-[18px] [transition:background_.35s,color_.35s] [.vm-card:hover_&]:bg-gold [.vm-card:hover_&]:text-navy">
                  <svg className="icon w-[26px] h-[26px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-eye" />
                  </svg>
                </div>
                <h3 className="text-white text-[24px] mb-[12px] ar:leading-[1.45]">
                  <span>{t("ourVision")}</span>
                </h3>
                <p className="text-start">{t("toBeTheFirstChoice")}</p>
              </div>
              <div className="vm-card reveal bg-blue text-white p-[38px] rounded-card relative overflow-hidden border border-solid border-transparent hover:border-[color:rgba(37,45,244,.35)] hover:[box-shadow:rgba(11,22,64,.28)_0px_22px_50px] before:[content:''] before:absolute before:w-[200px] before:h-[200px] before:rounded-[50%] before:border-[30px] before:border-solid before:border-[color:rgba(37,45,244,.08)] before:top-[-60px] before:end-[-60px] before:[transition:transform_.6s,border-color_.6s] hover:before:border-[color:rgba(37,45,244,.14)]">
                <div className="vm-icon w-[54px] h-[54px] rounded-[12px] bg-[color:rgba(201,164,92,.15)] text-gold grid place-items-center mb-[18px] [transition:background_.35s,color_.35s] [.vm-card:hover_&]:bg-gold [.vm-card:hover_&]:text-navy">
                  <svg className="icon w-[26px] h-[26px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-target" />
                  </svg>
                </div>
                <h3 className="text-white text-[24px] mb-[12px] ar:leading-[1.45]">
                  <span>{t("ourMission")}</span>
                </h3>
                <p className="text-start">{t("toDeliverAccurateReliableAnd")}</p>
              </div>
            </div>
          </div>
        </section>
        <section className="section soft py-[96px] px-0 bg-white border-t [border-top-style:solid] border-t-line max-640:py-[70px] max-640:px-0" id="why">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
            <div className="section-head center reveal max-w-[720px] mb-[52px] text-center mx-auto">
              <div className="eyebrow inline-flex items-center gap-[10px] text-[14px] font-bold tracking-[.14em] uppercase text-brand-red mb-[14px] justify-center ar:tracking-[0px] ar:text-[17px] before:[content:''] before:w-[28px] before:h-[2px] before:bg-current">
                <span>{t("whyChooseJrc")}</span>
              </div>
              <h2 className="text-[length:clamp(28px,4vw,42px)] mb-[14px] text-navy ar:leading-[1.45] ar:font-extrabold">
                <span>{t("whatSetsUsApart")}</span>
              </h2>
            </div>
            <div className="values grid grid-cols-[repeat(5,1fr)] gap-[18px] max-1080:grid-cols-[repeat(3,1fr)] max-640:grid-cols-[1fr_1fr] max-380:grid-cols-[1fr] min-641:flex min-641:flex-wrap min-641:justify-center">
              <div className="value reveal bg-white border border-solid border-line rounded-card py-[28px] px-[20px] text-center hover:[box-shadow:var(--shadow-card)] hover:border-transparent">
                <div className="ico w-[58px] h-[58px] mt-0 mx-auto mb-[14px] rounded-[50%] grid place-items-center bg-[color:rgba(37,45,244,.1)] text-blue [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                  <svg className="icon w-[26px] h-[26px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-award" />
                  </svg>
                </div>
                <h3 className="text-[18px] mb-[6px]">
                  <span>{t("experienceAndProfessionalism")}</span>
                </h3>
                <p className="text-[15.5px] text-muted text-center">
                  <span>{t("extensiveTranslationExpertise")}</span>
                </p>
              </div>
              <div className="value reveal bg-white border border-solid border-line rounded-card py-[28px] px-[20px] text-center hover:[box-shadow:var(--shadow-card)] hover:border-transparent">
                <div className="ico w-[58px] h-[58px] mt-0 mx-auto mb-[14px] rounded-[50%] grid place-items-center bg-[color:rgba(37,45,244,.1)] text-blue [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                  <svg className="icon w-[26px] h-[26px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-check" />
                  </svg>
                </div>
                <h3 className="text-[18px] mb-[6px]">
                  <span>{t("certifiedAndReliableTranslations")}</span>
                </h3>
                <p className="text-[15.5px] text-muted text-center">
                  <span>{t("accuracyAndOfficialRecognition")}</span>
                </p>
              </div>
              <div className="value reveal bg-white border border-solid border-line rounded-card py-[28px] px-[20px] text-center hover:[box-shadow:var(--shadow-card)] hover:border-transparent">
                <div className="ico w-[58px] h-[58px] mt-0 mx-auto mb-[14px] rounded-[50%] grid place-items-center bg-[color:rgba(37,45,244,.1)] text-blue [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                  <svg className="icon w-[26px] h-[26px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-users" />
                  </svg>
                </div>
                <h3 className="text-[18px] mb-[6px]">
                  <span>{t("qualifiedAndSpecializedTeam")}</span>
                </h3>
                <p className="text-[15.5px] text-muted text-center">
                  <span>{t("expertsAcrossLanguagesAndFields")}</span>
                </p>
              </div>
              <div className="value reveal bg-white border border-solid border-line rounded-card py-[28px] px-[20px] text-center hover:[box-shadow:var(--shadow-card)] hover:border-transparent">
                <div className="ico w-[58px] h-[58px] mt-0 mx-auto mb-[14px] rounded-[50%] grid place-items-center bg-[color:rgba(37,45,244,.1)] text-blue [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                  <svg className="icon w-[26px] h-[26px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-globe" />
                  </svg>
                </div>
                <h3 className="text-[18px] mb-[6px]">
                  <span>{t("comprehensiveServices")}</span>
                </h3>
                <p className="text-[15.5px] text-muted text-center">
                  <span>{t("completeLanguageSolutions")}</span>
                </p>
              </div>
              <div className="value reveal bg-white border border-solid border-line rounded-card py-[28px] px-[20px] text-center hover:[box-shadow:var(--shadow-card)] hover:border-transparent">
                <div className="ico w-[58px] h-[58px] mt-0 mx-auto mb-[14px] rounded-[50%] grid place-items-center bg-[color:rgba(37,45,244,.1)] text-blue [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                  <svg className="icon w-[26px] h-[26px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-lock" />
                  </svg>
                </div>
                <h3 className="text-[18px] mb-[6px]">
                  <span>{t("confidentialityAndDataProtection")}</span>
                </h3>
                <p className="text-[15.5px] text-muted text-center">
                  <span>{t("completeDocumentPrivacy")}</span>
                </p>
              </div>
              <div className="value reveal bg-white border border-solid border-line rounded-card py-[28px] px-[20px] text-center hover:[box-shadow:var(--shadow-card)] hover:border-transparent">
                <div className="ico w-[58px] h-[58px] mt-0 mx-auto mb-[14px] rounded-[50%] grid place-items-center bg-[color:rgba(37,45,244,.1)] text-blue [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                  <svg className="icon w-[26px] h-[26px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-clock" />
                  </svg>
                </div>
                <h3 className="text-[18px] mb-[6px]">
                  <span>{t("timelyDelivery")}</span>
                </h3>
                <p className="text-[15.5px] text-muted text-center">
                  <span>{t("alwaysMeetingDeadlines")}</span>
                </p>
              </div>
              <div className="value reveal bg-white border border-solid border-line rounded-card py-[28px] px-[20px] text-center hover:[box-shadow:var(--shadow-card)] hover:border-transparent min-381:max-640:col-[1_/_-1] min-381:max-640:justify-self-center min-381:max-640:w-[calc(50%_-_9px)]">
                <div className="ico w-[58px] h-[58px] mt-0 mx-auto mb-[14px] rounded-[50%] grid place-items-center bg-[color:rgba(37,45,244,.1)] text-blue [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                  <svg className="icon w-[26px] h-[26px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                    <use href="#i-receipt" />
                  </svg>
                </div>
                <h3 className="text-[18px] mb-[6px]">
                  <span>{t("competitivePricing")}</span>
                </h3>
                <p className="text-[15.5px] text-muted text-center">
                  <span>{t("qualityServicesAtAffordableRates")}</span>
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
