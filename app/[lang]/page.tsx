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
  "name": "index",
  "page": "home",
  "keywords": "Certified Translation in Amman, Military Interpretation Services in Jordan, Arabic–English Legal Translation, Document Translation for Embassies, Professional Interpretation Services, مكتب ترجمة معتمد في عمان, مكتب ترجمة معتمد للسفارات, مكتب ترجمة معتمد قريب مني",
  "ogImage": "/assets/share.jpg",
  "article": false
};

// What search engines read about this page (breadcrumbs, questions, service or article details).
// It repeats text shown on the page: when that text changes, change it here too.
const structuredData: Record<Lang, object[]> = {
  "en": [],
  "ar": []
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = await getTranslations({ locale: lang, namespace: "home" });
  return buildMetadata({ ...info, title: t("metaTitle"), description: t("metaDescription") }, lang);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  setRequestLocale(lang);
  const t = await getTranslations({ locale: lang, namespace: "home" });
  return (
    <>
      <link rel="preload" as="image" fetchPriority="high" media="(max-width: 900px)" href={`/assets/hero-certified-client${lang === "ar" ? "-ar-v2" : ""}-sm.webp`} />
      <link rel="preload" as="image" fetchPriority="high" media="(min-width: 900.02px)" href={`/assets/hero-certified-client${lang === "ar" ? "-ar-v2" : ""}.webp`} />
      <Sprite />
      <Header lang={lang} page="home" name="index" />
      <main>
        <section className="hero relative min-h-[min(60vh,520px)] flex items-center text-white overflow-hidden bg-navy after:[content:''] after:absolute after:inset-0 after:[background:linear-gradient(0deg,var(--navy)_0,rgba(11,22,64,0)_150px),linear-gradient(90deg,rgba(11,22,64,.94)_0%,rgba(11,22,64,.78)_45%,rgba(11,22,64,.35)_100%)] ar:after:[background:linear-gradient(0deg,var(--navy)_0,rgba(11,22,64,0)_150px),linear-gradient(270deg,rgba(11,22,64,.94)_0%,rgba(11,22,64,.78)_45%,rgba(11,22,64,.35)_100%)] max-640:after:[background:linear-gradient(0deg,var(--navy)_0,rgba(11,22,64,0)_150px),rgba(11,22,64,.76)] max-640:ar:after:[background:linear-gradient(0deg,var(--navy)_0,rgba(11,22,64,0)_150px),rgba(11,22,64,.76)] max-640:flex-col max-640:items-stretch" id="home">
          <div className="hero-slide img-certified active absolute inset-0 bg-cover bg-center opacity-[0] [transition:opacity_1.2s,transform_7s] [will-change:transform,background-position] [background-image:url('/assets/hero-certified-client.webp')] [&.active]:opacity-[1] rtl:[background-image:url('/assets/hero-certified-client-ar-v2.webp')] max-900:[background-image:url('/assets/hero-certified-client-sm.webp')] max-900:rtl:[background-image:url('/assets/hero-certified-client-ar-v2-sm.webp')] motion-reduce:[transition:opacity_.3s]" style={{ backgroundPosition: "72% 30%" }} />
          <div className="hero-slide img-interpreters later absolute inset-0 bg-cover bg-center opacity-[0] [transition:opacity_1.2s,transform_7s] [will-change:transform,background-position] [&.active]:opacity-[1] motion-reduce:[transition:opacity_.3s]" style={{ backgroundPosition: "center 30%" }} />
          <div className="hero-slide img-military later absolute inset-0 bg-cover bg-center opacity-[0] [transition:opacity_1.2s,transform_7s] [will-change:transform,background-position] [&.active]:opacity-[1] motion-reduce:[transition:opacity_.3s]" style={{ backgroundPosition: "center 35%" }} />
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto relative z-[2] pt-[46px] px-0 pb-[124px] max-640:pt-[48px] max-640:px-0 max-640:pb-[20px] max-640:my-auto">
            <div className="hero-content max-w-[700px]">
              <div className="eyebrow inline-flex items-center gap-[10px] text-[14px] font-bold tracking-[.14em] uppercase text-gold mb-[14px] opacity-[0] [animation-duration:.9s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.15s] ar:tracking-[0px] ar:text-[17px] before:[content:''] before:w-[28px] before:h-[2px] before:bg-current motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
                <span>{t("since2017")}</span>
              </div>
              <h1 className="text-white text-[length:clamp(36px,6vw,64px)] mb-[18px] opacity-[0] [animation-duration:.9s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.3s] ar:leading-[1.45] ar:font-extrabold motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
                <span>{t.rich("jordanRiverCenterForCertified", {
                  em: (chunks) => <em className="not-italic text-brand-red">{chunks}</em>,
                  em2: (chunks) => <em className="not-italic text-brand-red ar:block">{chunks}</em>,
                })}</span>
              </h1>
              <p className="lead text-[length:clamp(17px,2vw,21px)] text-[#e1e7f7] mb-[26px] max-w-[600px] opacity-[0] [animation-duration:.9s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.5s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
                <span>{t("certifiedTranslationInterpretationServicesIn")}</span>
              </p>
              <div className="hero-ctas flex flex-wrap gap-[14px] opacity-[0] [animation-duration:.9s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.65s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1] max-1024:mt-[64px] max-640:mt-[76px]">
                <Link href={`/${lang}/contact/`} className="btn btn-quote btn-lg inline-flex items-center gap-[12px] py-[17px] px-[34px] rounded-[999px] font-bold text-[18px] [transition:transform_.2s,background_.2s,color_.2s,box-shadow_.2s] cursor-pointer [border:0px] [font-family:inherit] relative overflow-hidden isolate bg-brand-red text-white [box-shadow:rgba(225,29,46,.35)_0px_10px_26px] after:[content:''] after:absolute after:top-0 after:bottom-0 after:left-[-75%] after:w-[50%] after:z-[-1] after:[background:linear-gradient(120deg,transparent,rgba(255,255,255,.35),transparent)] after:[transform:skewX(-20deg)] after:[transition:left_.6s] after:pointer-events-none hover:after:left-[125%] rtl:after:left-auto rtl:after:right-[-75%] rtl:after:[transform:skewX(20deg)] rtl:after:[transition:right_.6s] rtl:hover:after:left-auto rtl:hover:after:right-[125%] hover:bg-[#c4142a] hover:[transform:translateY(-2px)] motion-reduce:after:hidden">
                  <span>{t("getAFreeQuote")}</span>
                  <svg className="icon flip w-[1.3em] h-[1.3em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
                {" "}
                <Link href={`/${lang}/services/`} className="btn btn-services inline-flex items-center gap-[10px] py-[14px] px-[28px] rounded-[999px] font-extrabold text-[15px] [transition:transform_.2s,background_.2s,color_.2s,box-shadow_.2s] cursor-pointer border-[1.5px] border-solid border-blue [border-image-source:none] [border-image-slice:100%] [border-image-width:1] [border-image-outset:0] [border-image-repeat:stretch] [font-family:inherit] relative overflow-hidden isolate bg-blue text-white after:[content:''] after:absolute after:top-0 after:bottom-0 after:left-[-75%] after:w-[50%] after:z-[-1] after:[background:linear-gradient(120deg,transparent,rgba(255,255,255,.35),transparent)] after:[transform:skewX(-20deg)] after:[transition:left_.6s] after:pointer-events-none hover:after:left-[125%] rtl:after:left-auto rtl:after:right-[-75%] rtl:after:[transform:skewX(20deg)] rtl:after:[transition:right_.6s] rtl:hover:after:left-auto rtl:hover:after:right-[125%] motion-reduce:after:hidden hover:bg-white hover:border-white hover:text-blue">
                  <span>{t("ourServices")}</span>
                </Link>
              </div>
            </div>
          </div>
          <button className="hero-arrow hero-side prev grid place-items-center w-[44px] h-[44px] flex-[0_0_auto] p-0 rounded-[50%] border border-solid border-[color:rgba(255,255,255,.65)] bg-[color:rgba(11,22,64,.55)] text-white cursor-pointer [transition:background_.2s,border-color_.2s] absolute top-[50%] z-[4] mt-[-22px] start-[12px] hover:[outline:none] focus-visible:[outline:none] min-1360:w-[50px] min-1360:h-[50px] min-1360:mt-[-25px] min-1360:bg-[color:rgba(11,22,64,.35)] min-1360:border-[color:rgba(255,255,255,.55)] min-1360:start-[22px] max-640:w-[38px] max-640:h-[38px] max-640:mt-[-19px] max-640:start-[6px]" type="button">
            <svg className="icon w-[19px] h-[19px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] [transform:scaleX(-1)] ar:[transform:none] min-1360:w-[20px] min-1360:h-[20px]">
              <use href="#i-arrow" />
            </svg>
            <span className="sr absolute w-[1px] h-[1px] overflow-hidden [clip-path:inset(50%)] whitespace-nowrap">{t("previousPicture")}</span>
          </button>
          {" "}
          <button className="hero-arrow hero-side next grid place-items-center w-[44px] h-[44px] flex-[0_0_auto] p-0 rounded-[50%] border border-solid border-[color:rgba(255,255,255,.65)] bg-[color:rgba(11,22,64,.55)] text-white cursor-pointer [transition:background_.2s,border-color_.2s] absolute top-[50%] z-[4] mt-[-22px] end-[12px] hover:[outline:none] focus-visible:[outline:none] min-1360:w-[50px] min-1360:h-[50px] min-1360:mt-[-25px] min-1360:bg-[color:rgba(11,22,64,.35)] min-1360:border-[color:rgba(255,255,255,.55)] min-1360:end-[22px] max-640:w-[38px] max-640:h-[38px] max-640:mt-[-19px] max-640:end-[6px]" type="button">
            <svg className="icon flip w-[19px] h-[19px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)] min-1360:w-[20px] min-1360:h-[20px]">
              <use href="#i-arrow" />
            </svg>
            <span className="sr absolute w-[1px] h-[1px] overflow-hidden [clip-path:inset(50%)] whitespace-nowrap">{t("nextPicture")}</span>
          </button>
          <div className="hero-nav absolute bottom-[96px] end-[max(16px,50%_-_600px)] z-[3] flex items-center gap-[14px] p-[7px] ps-[16px] rounded-[999px] bg-[color:rgba(11,22,64,.62)] border border-solid border-[color:rgba(255,255,255,.22)] [backdrop-filter:blur(6px)] [animation:fadeIn_1s_1s_both] max-640:relative max-640:inset-auto max-640:mt-0 max-640:mx-[16px] max-640:mb-[86px] max-640:gap-[10px] max-640:ps-[12px] motion-reduce:[animation:none] motion-reduce:opacity-[1]">
            <button className="hero-arrow prev hidden place-items-center w-[34px] h-[34px] flex-[0_0_auto] p-0 rounded-[50%] border border-solid border-[color:rgba(255,255,255,.35)] bg-[color:rgba(255,255,255,.08)] text-white cursor-pointer [transition:background_.2s,border-color_.2s] hover:bg-brand-red hover:border-brand-red hover:[outline:none] focus-visible:bg-brand-red focus-visible:border-brand-red focus-visible:[outline:none]" type="button">
              <svg className="icon w-[16px] h-[16px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] [transform:scaleX(-1)] ar:[transform:none]">
                <use href="#i-arrow" />
              </svg>
              <span className="sr absolute w-[1px] h-[1px] overflow-hidden [clip-path:inset(50%)] whitespace-nowrap">{t("previousPicture")}</span>
            </button>
            {" "}
            <button className="hero-arrow next hidden place-items-center w-[34px] h-[34px] flex-[0_0_auto] p-0 rounded-[50%] border border-solid border-[color:rgba(255,255,255,.35)] bg-[color:rgba(255,255,255,.08)] text-white cursor-pointer [transition:background_.2s,border-color_.2s] ms-[-8px] hover:bg-brand-red hover:border-brand-red hover:[outline:none] focus-visible:bg-brand-red focus-visible:border-brand-red focus-visible:[outline:none]" type="button">
              <svg className="icon flip w-[16px] h-[16px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                <use href="#i-arrow" />
              </svg>
              <span className="sr absolute w-[1px] h-[1px] overflow-hidden [clip-path:inset(50%)] whitespace-nowrap">{t("nextPicture")}</span>
            </button>
            <div className="hero-dots flex items-center gap-[4px] pe-[14px] border-e [border-inline-end-style:solid] border-e-[color:rgba(255,255,255,.25)] max-640:pe-[6px] max-640:gap-0 max-640:ms-[-4px]">
              <button className="active relative w-[22px] h-[24px] p-0 [border:0px] bg-transparent cursor-pointer [transition:width_.3s] before:[content:''] before:absolute before:[inset-inline:0px] before:top-[10px] before:h-[4px] before:rounded-[4px] before:bg-[color:rgba(255,255,255,.4)] after:[content:''] after:absolute after:[inset-inline:0px] after:top-[10px] after:h-[4px] after:rounded-[4px] [.hero-dots_&.active]:w-[42px] [.hero-dots_&.active]:after:bg-brand-red [.hero-dots_&.active]:after:[transform-origin:left_center] [.hero-dots_&.active]:after:[animation:heroProgress_6s_linear_forwards] rtl:[.hero-dots_&.active]:after:[transform-origin:right_center] focus-visible:[outline:#fff_solid_2px] focus-visible:[outline-offset:2px] focus-visible:rounded-[4px] max-640:w-[24px] max-640:before:[inset-inline:4px] max-640:after:[inset-inline:4px] max-640:[.hero-dots_&.active]:w-[36px] motion-reduce:[.hero-dots_&.active]:after:[animation:none]" type="button" aria-label="Slide 1" />
              <button className="relative w-[22px] h-[24px] p-0 [border:0px] bg-transparent cursor-pointer [transition:width_.3s] before:[content:''] before:absolute before:[inset-inline:0px] before:top-[10px] before:h-[4px] before:rounded-[4px] before:bg-[color:rgba(255,255,255,.4)] after:[content:''] after:absolute after:[inset-inline:0px] after:top-[10px] after:h-[4px] after:rounded-[4px] [.hero-dots_&.active]:w-[42px] [.hero-dots_&.active]:after:bg-brand-red [.hero-dots_&.active]:after:[transform-origin:left_center] [.hero-dots_&.active]:after:[animation:heroProgress_6s_linear_forwards] rtl:[.hero-dots_&.active]:after:[transform-origin:right_center] focus-visible:[outline:#fff_solid_2px] focus-visible:[outline-offset:2px] focus-visible:rounded-[4px] max-640:w-[24px] max-640:before:[inset-inline:4px] max-640:after:[inset-inline:4px] max-640:[.hero-dots_&.active]:w-[36px] motion-reduce:[.hero-dots_&.active]:after:[animation:none]" type="button" aria-label="Slide 2" />
              <button className="relative w-[22px] h-[24px] p-0 [border:0px] bg-transparent cursor-pointer [transition:width_.3s] before:[content:''] before:absolute before:[inset-inline:0px] before:top-[10px] before:h-[4px] before:rounded-[4px] before:bg-[color:rgba(255,255,255,.4)] after:[content:''] after:absolute after:[inset-inline:0px] after:top-[10px] after:h-[4px] after:rounded-[4px] [.hero-dots_&.active]:w-[42px] [.hero-dots_&.active]:after:bg-brand-red [.hero-dots_&.active]:after:[transform-origin:left_center] [.hero-dots_&.active]:after:[animation:heroProgress_6s_linear_forwards] rtl:[.hero-dots_&.active]:after:[transform-origin:right_center] focus-visible:[outline:#fff_solid_2px] focus-visible:[outline-offset:2px] focus-visible:rounded-[4px] max-640:w-[24px] max-640:before:[inset-inline:4px] max-640:after:[inset-inline:4px] max-640:[.hero-dots_&.active]:w-[36px] motion-reduce:[.hero-dots_&.active]:after:[animation:none]" type="button" aria-label="Slide 3" />
            </div>
            <div className="hero-captions grid max-640:flex-1">
              <Link href={`/${lang}/certified-translation-amman/`} className="hero-caption active [grid-area:1_/_1] inline-flex items-center justify-between gap-[12px] text-white font-bold text-[15.5px] opacity-[0] invisible pointer-events-none [&.active]:pointer-events-auto [transform:translateY(6px)] [transition:opacity_.6s,transform_.6s,visibility_.6s] [&.active]:opacity-[1] [&.active]:visible [&.active]:[transform:none] max-640:text-[13.5px]">
                <span>{t("certifiedTranslation2")}</span>
                <svg className="icon flip w-[32px] h-[32px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] p-[8px] rounded-[50%] bg-white text-navy [transition:background_.2s,color_.2s] ar:[transform:scaleX(-1)] [.hero-caption:hover_&]:bg-brand-red [.hero-caption:hover_&]:text-white">
                  <use href="#i-arrow" />
                </svg>
              </Link>
              {" "}
              <Link href={`/${lang}/interpretation-services-jordan/`} className="hero-caption [grid-area:1_/_1] inline-flex items-center justify-between gap-[12px] text-white font-bold text-[15.5px] opacity-[0] invisible pointer-events-none [&.active]:pointer-events-auto [transform:translateY(6px)] [transition:opacity_.6s,transform_.6s,visibility_.6s] [&.active]:opacity-[1] [&.active]:visible [&.active]:[transform:none] max-640:text-[13.5px]">
                <span>{t("interpretation2")}</span>
                <svg className="icon flip w-[32px] h-[32px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] p-[8px] rounded-[50%] bg-white text-navy [transition:background_.2s,color_.2s] ar:[transform:scaleX(-1)] [.hero-caption:hover_&]:bg-brand-red [.hero-caption:hover_&]:text-white">
                  <use href="#i-arrow" />
                </svg>
              </Link>
              {" "}
              <Link href={`/${lang}/military-interpretation-jordan/`} className="hero-caption [grid-area:1_/_1] inline-flex items-center justify-between gap-[12px] text-white font-bold text-[15.5px] opacity-[0] invisible pointer-events-none [&.active]:pointer-events-auto [transform:translateY(6px)] [transition:opacity_.6s,transform_.6s,visibility_.6s] [&.active]:opacity-[1] [&.active]:visible [&.active]:[transform:none] max-640:text-[13.5px]">
                <span>{t("militaryDefenseInterpretation")}</span>
                <svg className="icon flip w-[32px] h-[32px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] p-[8px] rounded-[50%] bg-white text-navy [transition:background_.2s,color_.2s] ar:[transform:scaleX(-1)] [.hero-caption:hover_&]:bg-brand-red [.hero-caption:hover_&]:text-white">
                  <use href="#i-arrow" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
        <section className="stats relative z-[5] mt-[-70px]">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
            <div className="stats-grid grid grid-cols-[1fr_1fr_1fr_1.55fr] gap-[18px] max-960:grid-cols-[repeat(2,1fr)] max-960:gap-[14px] max-640:grid-cols-[repeat(3,1fr)] max-640:gap-[8px]">
              <div className="stat flex flex-col justify-center py-[26px] px-[24px] text-center bg-white border-[2px] border-solid border-blue rounded-card [box-shadow:rgba(11,22,64,.14)_0px_20px_50px] max-640:py-[18px] max-640:px-[8px] max-640:border-[1.5px]">
                <div className="num font-head text-[40px] font-bold text-navy leading-[1] max-640:text-[26px]"><span className="text-blue text-[0.5em] font-semibold align-middle">{t("since")}</span><b data-count="2017" data-from="2000">2017</b></div>
                <div className="label text-muted text-[15.5px] mt-[8px] font-bold max-640:text-[13.5px] max-640:leading-[1.5]">
                  <span>{t("fullyLicensedInJordan")}</span>
                </div>
              </div>
              <div className="stat flex flex-col justify-center py-[26px] px-[24px] text-center bg-white border-[2px] border-solid border-blue rounded-card [box-shadow:rgba(11,22,64,.14)_0px_20px_50px] max-640:py-[18px] max-640:px-[8px] max-640:border-[1.5px]">
                <div className="num font-head text-[40px] font-bold text-navy leading-[1] max-640:text-[26px]" dir="ltr">
                  <b data-count="7">0</b>
                  <span className="text-blue">+</span>
                </div>
                <div className="label text-muted text-[15.5px] mt-[8px] font-bold max-640:text-[13.5px] max-640:leading-[1.5]">
                  <span>{t("languagePairs")}</span>
                </div>
              </div>
              <div className="stat flex flex-col justify-center py-[26px] px-[24px] text-center bg-white border-[2px] border-solid border-blue rounded-card [box-shadow:rgba(11,22,64,.14)_0px_20px_50px] max-640:py-[18px] max-640:px-[8px] max-640:border-[1.5px]">
                <div className="num font-head text-[40px] font-bold text-navy leading-[1] max-640:text-[26px]" dir="ltr">
                  <b data-count="15">0</b>
                  <span className="text-blue">+</span>
                </div>
                <div className="label text-muted text-[15.5px] mt-[8px] font-bold max-640:text-[13.5px] max-640:leading-[1.5]">
                  <span>{t("documentCategories")}</span>
                </div>
              </div>
              <div className="stat flex flex-col justify-center py-[26px] px-[24px] text-center bg-white border-[2px] border-solid border-blue rounded-card [box-shadow:rgba(11,22,64,.14)_0px_20px_50px] max-640:py-[18px] max-640:px-[20px] max-640:border-[1.5px] max-640:col-[1_/_-1]">
                <div className="num font-head text-[40px] font-bold text-navy leading-[1] max-640:text-[26px]" dir="ltr">
                  <b data-count="6">0</b>
                </div>
                <div className="label text-muted text-[15.5px] mt-[8px] font-bold max-640:text-[14.5px] max-640:leading-[1.5]">
                  <span>{t("coreServicesTranslationInterpretationMilitary")}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section welcome py-[96px] px-0 text-center max-640:py-[70px] max-640:px-0" id="welcome">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
            <h2 className="welcome-title reveal text-[length:clamp(26px,4.4vw,52px)] leading-[1.3] text-brand-red mb-[48px] [text-wrap:balance] ar:leading-[1.45] ar:font-extrabold max-640:mb-[32px]">
              <span>{t.rich("welcomeToTheBestCertified", {
                small: (chunks) => <small className="block text-[0.56em] text-navy mb-[6px]">{chunks}</small>,
              })}</span>
            </h2>
            <div className="stamps grid grid-cols-[1fr_1.25fr_1fr] items-center gap-[clamp(16px,4vw,56px)] max-w-[1000px] mx-auto max-640:grid-cols-[1fr_1fr]">
              <div className="stamp cursor-pointer [-webkit-tap-highlight-color:transparent] [.stamps_&.press]:[animation:stampPress_.45s] motion-reduce:[.stamps_&.press]:[animation:none]" style={{ "--r": "-8deg" } as React.CSSProperties}>
                <Image className="w-full h-auto [filter:drop-shadow(rgba(11,22,64,.1)_0px_10px_18px)]" src="/assets/stamp-certified-translation.webp" alt={t("altCertifiedTranslationStampOf")} width={720} height={661} sizes="(max-width: 640px) 60vw, 360px" />
              </div>
              <div className="stamp cursor-pointer [-webkit-tap-highlight-color:transparent] max-640:[grid-area:1_/_1_/_auto_/_-1] max-640:w-[80%] max-640:mx-auto" style={{ "--r": "0deg" } as React.CSSProperties}>
                <Image className="w-full h-auto [filter:drop-shadow(rgba(11,22,64,.1)_0px_10px_18px)]" src="/assets/jrc-logo-languages-r6.webp" alt={t("altJordanRiverCenterFor")} width={720} height={695} sizes="(max-width: 640px) 60vw, 360px" />
              </div>
              <div className="stamp cursor-pointer [-webkit-tap-highlight-color:transparent]" style={{ "--r": "7deg" } as React.CSSProperties}>
                <Image className="w-full h-auto [filter:drop-shadow(rgba(11,22,64,.1)_0px_10px_18px)]" src="/assets/stamp-sworn-translation.webp" alt={t("altSwornTranslationStampOf")} width={720} height={711} sizes="(max-width: 640px) 60vw, 360px" />
              </div>
            </div>
          </div>
        </section>
        <section className="section py-[96px] px-0 max-640:py-[70px] max-640:px-0" id="about">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
            <div className="about-grid grid grid-cols-[1fr_1.1fr] gap-[64px] items-stretch max-960:grid-cols-[1fr]">
              <div className="about-media whole reveal relative min-h-0 rounded-card [box-shadow:var(--shadow-card)] overflow-hidden aspect-[4/3] self-center">
                <Image className="absolute inset-0 w-full h-full object-cover [transition:transform_1.2s_cubic-bezier(.2,.7,.2,1)]" src="/assets/office-entrance.webp" sizes="(max-width: 960px) 100vw, 600px" alt={t("altEntranceOfTheJordan")} width={1448} height={1086} />
              </div>
              <div className="about-text reveal">
                <div className="eyebrow eyebrow-name inline-flex items-center gap-[10px] text-[14px] font-bold tracking-[.14em] uppercase text-brand-red mb-[14px] ar:tracking-[0px] ar:text-[17px] ar:text-blue before:[content:''] before:w-[28px] before:h-[2px] before:bg-current">
                  <span>{t("jordanRiverCenter")}</span>
                </div>
                <h2 className="text-[length:clamp(28px,4vw,40px)] mb-[20px] ar:leading-[1.45] ar:font-extrabold">
                  <span>{t("certifiedLegalTranslationAtThe")}</span>
                </h2>
                <h3 className="text-[length:clamp(19px,2.2vw,24px)] mb-[14px] ar:leading-[1.45]">
                  <span>{t.rich("whyChooseJordanRiverCenter", {
                    b: (chunks) => <b className="jrc-name text-blue font-bold">{chunks}</b>,
                  })}</span>
                </h3>
                <div>
                  <p className="text-muted mb-[16px]">{t.rich("atJordanRiverCenterFor", {
                    b: (chunks) => <b className="jrc-name text-blue font-bold">{chunks}</b>,
                  })}</p>
                  <p className="text-muted mb-[16px]">{t("sinceOurEstablishmentIn2017")}</p>
                  <p className="highlight text-ink! mb-[16px] bg-bg-soft border-s-[4px] [border-inline-start-style:solid] border-s-blue py-[18px] px-[22px] rounded-[10px] mt-[24px] mr-0 ml-0">{t.rich("aKeyStrengthOfJrc", {
                    b: (chunks) => <b className="jrc-name text-blue font-bold">{chunks}</b>,
                  })}</p>
                </div>
                <Link href={`/${lang}/about/`} className="btn btn-primary inline-flex items-center gap-[10px] py-[14px] px-[28px] rounded-[999px] font-semibold text-[15px] [transition:transform_.2s,background_.2s,color_.2s,box-shadow_.2s] cursor-pointer [border:0px] [font-family:inherit] relative overflow-hidden isolate bg-blue text-white [box-shadow:rgba(11,22,64,.25)_0px_8px_22px] mt-[8px] after:[content:''] after:absolute after:top-0 after:bottom-0 after:left-[-75%] after:w-[50%] after:z-[-1] after:[background:linear-gradient(120deg,transparent,rgba(255,255,255,.35),transparent)] after:[transform:skewX(-20deg)] after:[transition:left_.6s] after:pointer-events-none hover:after:left-[125%] rtl:after:left-auto rtl:after:right-[-75%] rtl:after:[transform:skewX(20deg)] rtl:after:[transition:right_.6s] rtl:hover:after:left-auto rtl:hover:after:right-[125%] hover:bg-blue hover:[transform:translateY(-2px)] motion-reduce:after:hidden">
                  <span>{t("readMoreAboutUs")}</span>
                  <svg className="icon flip w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                    <use href="#i-arrow" />
                  </svg>
                </Link>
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
                    <span>{t("militaryInterpretation2")}</span>
                    <svg className="icon flip w-[1.3em] h-[1.3em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] ar:[transform:scaleX(-1)]">
                      <use href="#i-arrow" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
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
                    <span>{t("interpretation2")}</span>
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
              <article className="svc reveal bg-white rounded-card [box-shadow:var(--shadow-card)] pt-[36px] pr-[30px] pl-[30px] pb-[84px] relative overflow-hidden flex flex-col after:[content:''] after:absolute after:[inset-inline:0px] after:bottom-0 after:h-[4px] after:[background:linear-gradient(90deg,var(--blue),var(--blue))] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[transition:transform_.35s] rtl:after:[transform-origin:right_center] hover:after:[transform:scaleX(1)] [&:has(.svc-link:focus-visible)]:[outline:3px_solid_var(--red)] [&:has(.svc-link:focus-visible)]:[outline-offset:3px]">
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
              </div>
            </div>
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
        <section className="section py-[96px] px-0 max-640:py-[70px] max-640:px-0" id="clients">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
            <div className="section-head center reveal max-w-[720px] mb-[52px] text-center mx-auto">
              <h2 className="text-[length:clamp(28px,4vw,42px)] mb-[14px] text-navy ar:leading-[1.45] ar:font-extrabold">
                <span>{t("amongOurClients")}</span>
              </h2>
            </div>
            <div className="clients-grid grid grid-cols-[repeat(3,1fr)] gap-[22px] max-1080:grid-cols-[repeat(2,1fr)] max-640:gap-[14px]">
              <div className="client reveal bg-white border border-solid border-line rounded-card py-[26px] px-[22px] text-center hover:[box-shadow:var(--shadow-card)] hover:border-transparent max-640:py-[18px] max-640:px-[12px]">
                <div className="client-logo h-[90px] grid place-items-center mb-[16px] max-640:h-[64px]">
                  <Image className="max-h-[90px] max-w-full w-auto object-contain [transition:transform_.35s] max-640:max-h-[64px]" src="/assets/clients/mop.webp" alt={t("altMinistryOfPlanningInternational")} width={244} height={83} sizes="160px" />
                </div>
                <p className="font-bold text-navy text-[16px] text-center max-640:text-[14px]">
                  <span>{t("ministryOfPlanningInternationalCooperation")}</span>
                </p>
              </div>
              <div className="client reveal bg-white border border-solid border-line rounded-card py-[26px] px-[22px] text-center hover:[box-shadow:var(--shadow-card)] hover:border-transparent max-640:py-[18px] max-640:px-[12px]">
                <div className="client-logo h-[90px] grid place-items-center mb-[16px] max-640:h-[64px]">
                  <Image className="max-h-[90px] max-w-full w-auto object-contain [transition:transform_.35s] max-640:max-h-[64px]" src="/assets/clients/gam.webp" alt={t("altGreaterAmmanMunicipality")} width={142} height={90} sizes="160px" />
                </div>
                <p className="font-bold text-navy text-[16px] text-center max-640:text-[14px]">
                  <span>{t("greaterAmmanMunicipality")}</span>
                </p>
              </div>
              <div className="client reveal bg-white border border-solid border-line rounded-card py-[26px] px-[22px] text-center hover:[box-shadow:var(--shadow-card)] hover:border-transparent max-640:py-[18px] max-640:px-[12px]">
                <div className="client-logo h-[90px] grid place-items-center mb-[16px] max-640:h-[64px]">
                  <Image className="max-h-[90px] max-w-full w-auto object-contain [transition:transform_.35s] max-640:max-h-[64px]" src="/assets/clients/acted.webp" alt={t("altActedJordan")} width={360} height={139} sizes="160px" />
                </div>
                <p className="font-bold text-navy text-[16px] text-center max-640:text-[14px]">
                  <span>{t("actedJordan")}</span>
                </p>
              </div>
              <div className="client reveal bg-white border border-solid border-line rounded-card py-[26px] px-[22px] text-center hover:[box-shadow:var(--shadow-card)] hover:border-transparent max-640:py-[18px] max-640:px-[12px]">
                <div className="client-logo h-[90px] grid place-items-center mb-[16px] max-640:h-[64px]">
                  <Image className="max-h-[90px] max-w-full w-auto object-contain [transition:transform_.35s] max-640:max-h-[64px]" src="/assets/clients/modee.webp" alt={t("altMinistryOfDigitalEconomy")} width={190} height={83} sizes="160px" />
                </div>
                <p className="font-bold text-navy text-[16px] text-center max-640:text-[14px]">
                  <span>{t("ministryOfDigitalEconomyAnd")}</span>
                </p>
              </div>
              <div className="client reveal bg-white border border-solid border-line rounded-card py-[26px] px-[22px] text-center hover:[box-shadow:var(--shadow-card)] hover:border-transparent max-640:py-[18px] max-640:px-[12px]">
                <div className="client-logo h-[90px] grid place-items-center mb-[16px] max-640:h-[64px]">
                  <Image className="max-h-[90px] max-w-full w-auto object-contain [transition:transform_.35s] max-640:max-h-[64px]" src="/assets/clients/psd.webp" alt={t("altPublicSecurityDirectorate")} width={233} height={84} sizes="160px" />
                </div>
                <p className="font-bold text-navy text-[16px] text-center max-640:text-[14px]">
                  <span>{t("publicSecurityDirectorate")}</span>
                </p>
              </div>
              <div className="client reveal bg-white border border-solid border-line rounded-card py-[26px] px-[22px] text-center hover:[box-shadow:var(--shadow-card)] hover:border-transparent max-640:py-[18px] max-640:px-[12px]">
                <div className="client-logo h-[90px] grid place-items-center mb-[16px] max-640:h-[64px]">
                  <Image className="max-h-[90px] max-w-full w-auto object-contain [transition:transform_.35s] max-640:max-h-[64px]" src="/assets/clients/state.webp" alt={t("altAtaProgramJordan")} width={240} height={240} sizes="160px" />
                </div>
                <p className="font-bold text-navy text-[16px] text-center max-640:text-[14px]">
                  <span>{t("ataProgramJordan")}</span>
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="section py-[96px] px-0 max-640:py-[70px] max-640:px-0" id="contact">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
            <div className="section-head center reveal max-w-[720px] mb-[52px] text-center mx-auto">
              <div className="eyebrow inline-flex items-center gap-[10px] text-[14px] font-bold tracking-[.14em] uppercase text-brand-red mb-[14px] justify-center ar:tracking-[0px] ar:text-[17px] before:[content:''] before:w-[28px] before:h-[2px] before:bg-current">
                <span>{t("contactUs")}</span>
              </div>
              <h2 className="text-[length:clamp(28px,4vw,42px)] mb-[14px] text-navy bg-transparent ar:leading-[1.45] ar:font-extrabold">
                <span>{t("requestAQuote")}</span>
              </h2>
              <p className="text-muted text-[19px] text-center">
                <span>{t("tellUsWhatYouNeed")}</span>
              </p>
            </div>
            <div className="contact-grid grid grid-cols-[1fr_1.2fr] gap-[40px] max-960:grid-cols-[1fr]">
              <div className="contact-info reveal grid gap-[16px] [align-content:start]">
                <div className="c-item flex gap-[16px] items-start bg-white rounded-card p-[22px] [box-shadow:var(--shadow-card)]">
                  <div className="ico w-[48px] h-[48px] rounded-[12px] bg-blue text-white grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-phone" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-body text-[16.5px] font-bold mb-[2px]">
                      <span>{t("phoneWhatsapp")}</span>
                    </h3>
                    <a className="text-muted text-[16px] hover:text-blue" href="tel:+962776053228" dir="ltr">+962-776053228</a>
                  </div>
                </div>
                <div className="c-item flex gap-[16px] items-start bg-white rounded-card p-[22px] [box-shadow:var(--shadow-card)]">
                  <div className="ico w-[48px] h-[48px] rounded-[12px] bg-blue text-white grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-mail" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-body text-[16.5px] font-bold mb-[2px]">
                      <span>{t("email")}</span>
                    </h3>
                    <a className="text-muted text-[16px] hover:text-blue" href="mailto:info@jrc-translation.com">info@jrc-translation.com</a>
                  </div>
                </div>
                <div className="c-item flex gap-[16px] items-start bg-white rounded-card p-[22px] [box-shadow:var(--shadow-card)]">
                  <div className="ico w-[48px] h-[48px] rounded-[12px] bg-blue text-white grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-pin" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-body text-[16.5px] font-bold mb-[2px]">
                      <span>{t("office")}</span>
                    </h3>
                    <p className="text-muted text-[16px] text-start">{t("queenRaniaAlAbdullahStreet")}</p>
                    <a className="map-link text-navy text-[16px] inline-flex items-center gap-[6px] min-h-[44px] mt-[6px] font-bold underline [text-underline-offset:4px] hover:text-blue" href="https://maps.app.goo.gl/UBt6GQNepTBSjN7G9" target="_blank" rel="noopener">
                      <svg className="icon w-[18px] h-[18px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                        <use href="#i-pin" />
                      </svg>
                      <span>{t("openInGoogleMaps")}</span>
                    </a>
                  </div>
                </div>
                <div className="c-item flex gap-[16px] items-start bg-white rounded-card p-[22px] [box-shadow:var(--shadow-card)]">
                  <div className="ico w-[48px] h-[48px] rounded-[12px] bg-blue text-white grid place-items-center flex-[0_0_auto] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)]">
                    <svg className="icon w-[22px] h-[22px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-globe" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-body text-[16.5px] font-bold mb-[2px]">
                      <span>{t("followUs")}</span>
                    </h3>
                    <p className="text-muted text-[16px] text-start"><a className="text-muted text-[16px] hover:text-blue" href="https://www.facebook.com/jrctranslation/" target="_blank" rel="noopener">Facebook</a> · <a className="text-muted text-[16px] hover:text-blue" href="https://www.instagram.com/jrctranslation/" target="_blank" rel="noopener">Instagram</a> · <a className="text-muted text-[16px] hover:text-blue" href="https://www.linkedin.com/company/jordan-river-center-for-certified-translation/home/" target="_blank" rel="noopener">LinkedIn</a></p>
                  </div>
                </div>
              </div>
              <form className="form reveal bg-white rounded-card p-[36px] [box-shadow:var(--shadow-card)] max-640:py-[28px] max-640:px-[22px]" id="quote-form" noValidate>
                <h3 className="text-[24px] mb-[6px] ar:leading-[1.45]">
                  <span>{t("getAFreeQuote2")}</span>
                </h3>
                <p className="text-muted mb-[22px] text-[16.5px]">
                  <span>{t("yourRequestOpensInWhatsapp")}</span>
                </p>
                <div className="form-row grid grid-cols-[1fr_1fr] gap-[14px] max-640:grid-cols-[1fr]">
                  <div className="field grid gap-[6px] mb-[14px]">
                    <label className="text-[15px] font-bold text-navy" htmlFor="f-name">
                      <span>{t("fullName")}</span>
                    </label>
                    <input className="[font-family:inherit] text-[16px] py-[12px] px-[14px] border-[1.5px] border-solid border-line rounded-[10px] bg-bg-soft text-ink [transition:border-color_.2s,background_.2s] w-full focus:[outline:none] focus:border-blue focus:bg-white" id="f-name" name="name" required placeholder={t("placeholderYourName")} />
                  </div>
                  <div className="field grid gap-[6px] mb-[14px]">
                    <label className="text-[15px] font-bold text-navy" htmlFor="f-phone">
                      <span>{t("phone")}</span>
                    </label>
                    <input className="[font-family:inherit] text-[16px] py-[12px] px-[14px] border-[1.5px] border-solid border-line rounded-[10px] bg-bg-soft text-ink [transition:border-color_.2s,background_.2s] w-full focus:[outline:none] focus:border-blue focus:bg-white rtl:[direction:rtl] rtl:text-right" id="f-phone" name="phone" type="tel" required placeholder={t("placeholder07xxxxxxxx")} />
                  </div>
                </div>
                <div className="form-row grid grid-cols-[1fr_1fr] gap-[14px] max-640:grid-cols-[1fr]">
                  <div className="field grid gap-[6px] mb-[14px]">
                    <label className="text-[15px] font-bold text-navy" htmlFor="f-service">
                      <span>{t("service")}</span>
                    </label>
                    {" "}
                    <select className="[font-family:inherit] text-[16px] py-[12px] px-[14px] border-[1.5px] border-solid border-line rounded-[10px] bg-bg-soft text-ink [transition:border-color_.2s,background_.2s] w-full focus:[outline:none] focus:border-blue focus:bg-white" id="f-service" name="service">
                      <option>{t("certifiedTranslation")}</option>
                      <option>{t("notarizedTranslation")}</option>
                      <option>{t("interpretation")}</option>
                      <option>{t("militaryInterpretation")}</option>
                      <option>{t("electronicServices")}</option>
                      <option>{t("other")}</option>
                    </select>
                  </div>
                  <div className="field grid gap-[6px] mb-[14px]">
                    <label className="text-[15px] font-bold text-navy" htmlFor="f-langs">
                      <span>{t("languages")}</span>
                    </label>
                    <input className="[font-family:inherit] text-[16px] py-[12px] px-[14px] border-[1.5px] border-solid border-line rounded-[10px] bg-bg-soft text-ink [transition:border-color_.2s,background_.2s] w-full focus:[outline:none] focus:border-blue focus:bg-white" id="f-langs" name="languages" placeholder={t("placeholderEGArabicEnglish")} />
                  </div>
                </div>
                <div className="field grid gap-[6px] mb-[14px]">
                  <label className="text-[15px] font-bold text-navy" htmlFor="f-msg">
                    <span>{t("details")}</span>
                  </label>
                  <textarea className="[font-family:inherit] text-[16px] py-[12px] px-[14px] border-[1.5px] border-solid border-line rounded-[10px] bg-bg-soft text-ink [transition:border-color_.2s,background_.2s] w-full min-h-[110px] resize-y focus:[outline:none] focus:border-blue focus:bg-white" id="f-msg" name="message" placeholder={t("placeholderDocumentTypeNumberOf")} />
                </div>
                <div className="form-actions flex gap-[12px] flex-wrap mt-[6px]">
                  <button type="submit" className="btn btn-wa btn-lg inline-flex items-center gap-[12px] py-[17px] px-[34px] rounded-[999px] font-bold text-[18px] [transition:transform_.2s,background_.2s,color_.2s,box-shadow_.2s] cursor-pointer [border:0px] [font-family:inherit] relative overflow-hidden isolate bg-[#25d366] text-navy [box-shadow:rgba(37,211,102,.35)_0px_10px_26px] after:[content:''] after:absolute after:top-0 after:bottom-0 after:left-[-75%] after:w-[50%] after:z-[-1] after:[background:linear-gradient(120deg,transparent,rgba(255,255,255,.35),transparent)] after:[transform:skewX(-20deg)] after:[transition:left_.6s] after:pointer-events-none hover:after:left-[125%] rtl:after:left-auto rtl:after:right-[-75%] rtl:after:[transform:skewX(20deg)] rtl:after:[transition:right_.6s] rtl:hover:after:left-auto rtl:hover:after:right-[125%] hover:bg-[#1fc35c] hover:[transform:translateY(-2px)] motion-reduce:after:hidden">
                    <svg className="icon icon-fill w-[1.3em] h-[1.3em] flex-[0_0_auto] fill-current stroke-none [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#s-wa" />
                    </svg>
                    <span>{t("sendViaWhatsapp")}</span>
                  </button>
                  {" "}
                  <button type="button" id="send-email" className="btn btn-outline btn-lg inline-flex items-center gap-[12px] py-[17px] px-[34px] rounded-[999px] font-bold text-[18px] [transition:transform_.2s,background_.2s,color_.2s,box-shadow_.2s] cursor-pointer border-[1.5px] border-solid border-blue [border-image-source:none] [border-image-slice:100%] [border-image-width:1] [border-image-outset:0] [border-image-repeat:stretch] [font-family:inherit] relative overflow-hidden isolate text-navy bg-transparent after:[content:''] after:absolute after:top-0 after:bottom-0 after:left-[-75%] after:w-[50%] after:z-[-1] after:[background:linear-gradient(120deg,transparent,rgba(255,255,255,.35),transparent)] after:[transform:skewX(-20deg)] after:[transition:left_.6s] after:pointer-events-none hover:after:left-[125%] rtl:after:left-auto rtl:after:right-[-75%] rtl:after:[transform:skewX(20deg)] rtl:after:[transition:right_.6s] rtl:hover:after:left-auto rtl:hover:after:right-[125%] hover:bg-blue hover:text-white motion-reduce:after:hidden">
                    <svg className="icon w-[1.3em] h-[1.3em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-mail" />
                    </svg>
                    <span>{t("sendViaEmail")}</span>
                  </button>
                </div>
              </form>
            </div>
            <div className="map reveal mt-[40px] rounded-card overflow-hidden [box-shadow:var(--shadow-card)] h-[360px]">
              <iframe className="w-full h-full [border:0px]" title="JRC office location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Jordan%20River%20Center%20for%20Certified%20Translation%2C%20Opposite%20North%20Amman%20Court%2C%20Amman&z=18&output=embed" />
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
