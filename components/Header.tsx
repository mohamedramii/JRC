import { getTranslations } from "next-intl/server";
import Link from "next/link";
import Image from "next/image";
import type { Lang } from "@/lib/site";
import { pathOf } from "@/lib/site";

export default async function Header({ lang, page, name }: { lang: Lang; page: string; name: string }) {
  const t = await getTranslations({ locale: lang, namespace: "Header" });
  const altPath = pathOf(lang === "ar" ? "en" : "ar", name);
  return (
    <>
      <div className="topbar bg-[#2a0687] text-[#f6e3e7] text-[14.5px]">
        <div className="container w-auto mx-auto m-0 flex justify-between items-center gap-y-[6px] gap-x-[16px] py-[8px] px-[clamp(16px,1.6vw,28px)] flex-wrap min-641:flex-nowrap max-380:gap-[8px]">
          <div className="topbar-info flex items-center gap-y-[4px] gap-x-[16px] flex-wrap min-641:flex-nowrap">
            <a className="tb-mail inline-flex items-center gap-[7px] min-641:whitespace-nowrap hover:text-white max-640:hidden min-1270:max-1489:en:hidden min-1080:max-1279:ar:hidden" href="mailto:info@jrc-translation.com"><svg className="icon w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-gold"><use href="#i-mail" /></svg>info@jrc-translation.com</a>
            {" "}
            <span className="tb-address inline-flex items-center gap-[7px] min-641:whitespace-nowrap max-1269:en:hidden max-1079:ar:hidden">
              <svg className="icon w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-gold">
                <use href="#i-pin" />
              </svg>
              <span className="inline-flex items-center gap-[7px]">{t("alJubaihaQueenRaniaStreet")}</span>
            </span>
            {" "}
            <span className="tb-hours inline-flex items-center gap-[7px] min-641:whitespace-nowrap max-1269:en:hidden max-1079:ar:hidden">
              <svg className="icon w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-gold">
                <use href="#i-clock" />
              </svg>
              <span className="inline-flex items-center gap-[7px]">{t("workingHoursDailyFrom9")}</span>
            </span>
          </div>
          <div className="socials flex gap-[10px] max-640:gap-[8px] max-380:gap-[6px]">
            <a className="w-[46px] h-[46px] rounded-[50%] grid place-items-center bg-white text-[#1877f2] [transition:background_.2s,color_.2s,transform_.2s] hover:bg-brand-red hover:text-white hover:[transform:translateY(-2px)] max-640:w-[38px] max-640:h-[38px] max-380:w-[35px] max-380:h-[35px]" href="https://www.facebook.com/jrctranslation/" target="_blank" rel="noopener" aria-label="Facebook">
              <svg className="w-[30px] h-[30px] fill-current max-640:w-[25px] max-640:h-[25px] max-380:w-[23px] max-380:h-[23px]">
                <use href="#s-fb" />
              </svg>
            </a>
            {" "}
            <a className="w-[46px] h-[46px] rounded-[50%] grid place-items-center bg-white text-[#e4405f] [transition:background_.2s,color_.2s,transform_.2s] hover:bg-brand-red hover:text-white hover:[transform:translateY(-2px)] max-640:w-[38px] max-640:h-[38px] max-380:w-[35px] max-380:h-[35px]" href="https://www.instagram.com/jrctranslation/" target="_blank" rel="noopener" aria-label="Instagram">
              <svg className="w-[30px] h-[30px] fill-current max-640:w-[25px] max-640:h-[25px] max-380:w-[23px] max-380:h-[23px]">
                <use href="#s-ig" />
              </svg>
            </a>
            {" "}
            <a className="w-[46px] h-[46px] rounded-[50%] grid place-items-center bg-white text-[#0a66c2] [transition:background_.2s,color_.2s,transform_.2s] hover:bg-brand-red hover:text-white hover:[transform:translateY(-2px)] max-640:w-[38px] max-640:h-[38px] max-380:w-[35px] max-380:h-[35px]" href="https://www.linkedin.com/company/jordan-river-center-for-certified-translation/home/" target="_blank" rel="noopener" aria-label="LinkedIn">
              <svg className="w-[30px] h-[30px] fill-current max-640:w-[25px] max-640:h-[25px] max-380:w-[23px] max-380:h-[23px]">
                <use href="#s-in" />
              </svg>
            </a>
            {" "}
            <a className="w-[46px] h-[46px] rounded-[50%] grid place-items-center bg-white text-[#25d366] [transition:background_.2s,color_.2s,transform_.2s] hover:bg-brand-red hover:text-white hover:[transform:translateY(-2px)] max-640:w-[38px] max-640:h-[38px] max-380:w-[35px] max-380:h-[35px]" href="https://wa.me/962776053228" target="_blank" rel="noopener" aria-label="WhatsApp">
              <svg className="w-[30px] h-[30px] fill-current max-640:w-[25px] max-640:h-[25px] max-380:w-[23px] max-380:h-[23px]">
                <use href="#s-wa" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <header className="header sticky top-0 z-[50] bg-[color:rgba(255,255,255,.96)] [backdrop-filter:blur(8px)] border-b [border-bottom-style:solid] border-b-line [transition:box-shadow_.2s] [&.scrolled]:[box-shadow:rgba(11,22,64,.08)_0px_6px_24px]">
        <div className="container w-[min(1200px,100%_-_32px)] mx-auto flex items-center justify-between h-[100px] max-640:h-[82px] gap-[20px] [transition:height_.3s] [.header.scrolled_&]:h-[80px] max-640:[.header.scrolled_&]:h-[68px] max-380:gap-[10px] min-1341:w-[min(1280px,100%_-_32px)] min-961:max-1080:w-[calc(100%_-_24px)] min-961:max-1080:gap-[14px]">
          <Link href={`/${lang}/`} className="brand flex items-center gap-[12px] max-380:gap-[8px]">
            <Image className="w-[86px] h-[86px] rounded-[0px] [transition:width_.3s,height_.3s] [.header.scrolled_.brand_&]:w-[68px] [.header.scrolled_.brand_&]:h-[68px] max-640:w-[58px] max-640:h-[58px] max-640:[.header.scrolled_.brand_&]:w-[52px] max-640:[.header.scrolled_.brand_&]:h-[52px]" src="/assets/logo.svg" alt={t("altJordanRiverCenterFor")} width={52} height={52} unoptimized loading="eager" />
            <div className="brand-text leading-[1.25]">
              <strong className="block font-head text-navy text-[16px] max-640:text-[14px] max-380:text-[12.5px]">{t.rich("jordanRiverCenterForCertified", {
                span: (chunks) => <span className="block">{chunks}</span>,
              })}</strong>
              {" "}
              <small className="text-muted text-[12px] max-640:hidden">{t("since2017")}</small>
            </div>
          </Link>
          <nav className="nav flex items-center max-960:fixed max-960:top-0 max-960:end-0 max-960:h-[100vh] max-960:w-[min(320px,85vw)] max-960:bg-white max-960:flex-col max-960:items-start max-960:pt-[100px] max-960:px-[30px] max-960:pb-[30px] max-960:[box-shadow:rgba(0,0,0,.15)_-10px_0px_40px] max-960:[transition:transform_.35s,visibility_.35s] max-960:invisible max-960:z-[70] max-960:[&.open]:visible max-960:[&.open]:overflow-y-auto" aria-label="Main">
            <Link href={`/${lang}/`} className={["font-bold text-[15px] text-navy relative py-[6px] px-0 whitespace-nowrap after:[content:''] after:absolute after:start-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-brand-red after:[transition:width_.25s] hover:after:w-full [.nav_&.active]:after:w-full max-960:text-[18px] min-961:max-1080:text-[14px]", page === "home" ? "active" : undefined].filter(Boolean).join(" ")}>
              <span>{t("home")}</span>
            </Link>
            {" "}
            <Link href={`/${lang}/about/`} className={["font-bold text-[15px] text-navy relative py-[6px] px-0 whitespace-nowrap after:[content:''] after:absolute after:start-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-brand-red after:[transition:width_.25s] hover:after:w-full [.nav_&.active]:after:w-full max-960:text-[18px] min-961:max-1080:text-[14px]", page === "about" ? "active" : undefined].filter(Boolean).join(" ")}>
              <span>{t("about")}</span>
            </Link>
            <div className="has-sub relative flex items-center gap-[2px] max-960:flex-wrap max-960:w-full">
              <Link href={`/${lang}/services/`} className={["font-bold text-[15px] text-navy relative py-[6px] px-0 whitespace-nowrap after:[content:''] after:absolute after:start-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-brand-red after:[transition:width_.25s] hover:after:w-full [.nav_&.active]:after:w-full max-960:text-[18px] min-961:max-1080:text-[14px]", page === "services" ? "active" : undefined].filter(Boolean).join(" ")}>
                <span>{t("services")}</span>
              </Link>
              {" "}
              <button className="sub-toggle grid place-items-center p-[4px] [border:0px] bg-transparent text-ink cursor-pointer" type="button" aria-expanded="false">
                <svg className="icon w-[16px] h-[16px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] [transition:transform_.25s] [.has-sub:hover_.sub-toggle_&]:[transform:rotate(180deg)] [.has-sub.open_.sub-toggle_&]:[transform:rotate(180deg)]">
                  <use href="#i-down" />
                </svg>
                <span className="sr absolute w-[1px] h-[1px] overflow-hidden [clip-path:inset(50%)] whitespace-nowrap">{t("services")}</span>
              </button>
              <div className="subnav absolute top-[100%] start-[-16px] z-[60] gap-[2px] w-max max-w-[380px] p-[10px] bg-white border border-solid border-line rounded-[12px] [box-shadow:rgba(11,22,64,.14)_0px_18px_40px] opacity-[0] invisible [transform:translateY(8px)] [transition:opacity_.2s,transform_.2s,visibility_.2s] [.has-sub:hover_&]:opacity-[1] [.has-sub:hover_&]:visible [.has-sub:hover_&]:[transform:none] [.has-sub:focus-within_&]:opacity-[1] [.has-sub:focus-within_&]:visible [.has-sub:focus-within_&]:[transform:none] [.has-sub.open_&]:opacity-[1] [.has-sub.open_&]:visible [.has-sub.open_&]:[transform:none] max-960:static max-960:w-full max-960:max-w-[none] max-960:pt-[6px] max-960:px-0 max-960:pb-0 max-960:[border:0px] max-960:[box-shadow:none] max-960:opacity-[1] max-960:visible max-960:[transform:none] max-960:[.has-sub:hover_&]:static max-960:[.has-sub:hover_&]:w-full max-960:[.has-sub:hover_&]:max-w-[none] max-960:[.has-sub:hover_&]:pt-[6px] max-960:[.has-sub:hover_&]:px-0 max-960:[.has-sub:hover_&]:pb-0 max-960:[.has-sub:hover_&]:[border:0px] max-960:[.has-sub:hover_&]:[box-shadow:none] max-960:[.has-sub:hover_&]:opacity-[1] max-960:[.has-sub:hover_&]:visible max-960:[.has-sub:hover_&]:[transform:none] max-960:[.has-sub:focus-within_&]:static max-960:[.has-sub:focus-within_&]:w-full max-960:[.has-sub:focus-within_&]:max-w-[none] max-960:[.has-sub:focus-within_&]:pt-[6px] max-960:[.has-sub:focus-within_&]:px-0 max-960:[.has-sub:focus-within_&]:pb-0 max-960:[.has-sub:focus-within_&]:[border:0px] max-960:[.has-sub:focus-within_&]:[box-shadow:none] max-960:[.has-sub:focus-within_&]:opacity-[1] max-960:[.has-sub:focus-within_&]:visible max-960:[.has-sub:focus-within_&]:[transform:none]">
                <Link href={`/${lang}/certified-translation-amman/`} className={["font-semibold text-[15px] text-navy relative py-[10px] px-[14px] whitespace-normal flex items-center gap-[10px] rounded-[8px] leading-[1.4] after:[content:''] after:absolute after:start-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-brand-red after:[transition:width_.25s] after:hidden hover:after:w-full [.nav_&.active]:after:w-full hover:bg-bg-soft hover:text-brand-red [.nav_.subnav_&.active]:bg-bg-soft [.nav_.subnav_&.active]:text-brand-red max-960:text-[16px] max-960:py-[8px] max-960:px-[10px]", name === "certified-translation-amman" ? "active" : undefined].filter(Boolean).join(" ")}>
                  <svg className="icon w-[18px] h-[18px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red">
                    <use href="#i-stamp" />
                  </svg>
                  <span>{t("translation")}</span>
                </Link>
                {" "}
                <Link href={`/${lang}/interpretation-services-jordan/`} className={["font-semibold text-[15px] text-navy relative py-[10px] px-[14px] whitespace-normal flex items-center gap-[10px] rounded-[8px] leading-[1.4] after:[content:''] after:absolute after:start-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-brand-red after:[transition:width_.25s] after:hidden hover:after:w-full [.nav_&.active]:after:w-full hover:bg-bg-soft hover:text-brand-red [.nav_.subnav_&.active]:bg-bg-soft [.nav_.subnav_&.active]:text-brand-red max-960:text-[16px] max-960:py-[8px] max-960:px-[10px]", name === "interpretation-services-jordan" ? "active" : undefined].filter(Boolean).join(" ")}>
                  <svg className="icon w-[18px] h-[18px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red">
                    <use href="#i-mic" />
                  </svg>
                  <span>{t("interpretation")}</span>
                </Link>
                {" "}
                <Link href={`/${lang}/military-interpretation-jordan/`} className={["font-semibold text-[15px] text-navy relative py-[10px] px-[14px] whitespace-normal flex items-center gap-[10px] rounded-[8px] leading-[1.4] after:[content:''] after:absolute after:start-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-brand-red after:[transition:width_.25s] after:hidden hover:after:w-full [.nav_&.active]:after:w-full hover:bg-bg-soft hover:text-brand-red [.nav_.subnav_&.active]:bg-bg-soft [.nav_.subnav_&.active]:text-brand-red max-960:text-[16px] max-960:py-[8px] max-960:px-[10px]", name === "military-interpretation-jordan" ? "active" : undefined].filter(Boolean).join(" ")}>
                  <svg className="icon w-[18px] h-[18px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red">
                    <use href="#i-shield" />
                  </svg>
                  <span>{t("militaryDefenseInterpretation")}</span>
                </Link>
                {" "}
                <Link href={`/${lang}/visa-immigration-translation/`} className={["font-semibold text-[15px] text-navy relative py-[10px] px-[14px] whitespace-normal flex items-center gap-[10px] rounded-[8px] leading-[1.4] after:[content:''] after:absolute after:start-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-brand-red after:[transition:width_.25s] after:hidden hover:after:w-full [.nav_&.active]:after:w-full hover:bg-bg-soft hover:text-brand-red [.nav_.subnav_&.active]:bg-bg-soft [.nav_.subnav_&.active]:text-brand-red max-960:text-[16px] max-960:py-[8px] max-960:px-[10px]", name === "visa-immigration-translation" ? "active" : undefined].filter(Boolean).join(" ")}>
                  <svg className="icon w-[18px] h-[18px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red">
                    <use href="#i-plane" />
                  </svg>
                  <span>{t("visaImmigrationDocumentsTranslation")}</span>
                </Link>
                {" "}
                <Link href={`/${lang}/interpretation-avsec-qhse-training/`} className={["font-semibold text-[15px] text-navy relative py-[10px] px-[14px] whitespace-normal flex items-center gap-[10px] rounded-[8px] leading-[1.4] after:[content:''] after:absolute after:start-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-brand-red after:[transition:width_.25s] after:hidden hover:after:w-full [.nav_&.active]:after:w-full hover:bg-bg-soft hover:text-brand-red [.nav_.subnav_&.active]:bg-bg-soft [.nav_.subnav_&.active]:text-brand-red max-960:text-[16px] max-960:py-[8px] max-960:px-[10px]", name === "interpretation-avsec-qhse-training" ? "active" : undefined].filter(Boolean).join(" ")}>
                  <svg className="icon w-[18px] h-[18px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red">
                    <use href="#i-cap" />
                  </svg>
                  <span>{t("aviationSecurityAvsecQhseTraining")}</span>
                </Link>
                {" "}
                <Link href={`/${lang}/electronic-services/`} className={["font-semibold text-[15px] text-navy relative py-[10px] px-[14px] whitespace-normal flex items-center gap-[10px] rounded-[8px] leading-[1.4] after:[content:''] after:absolute after:start-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-brand-red after:[transition:width_.25s] after:hidden hover:after:w-full [.nav_&.active]:after:w-full hover:bg-bg-soft hover:text-brand-red [.nav_.subnav_&.active]:bg-bg-soft [.nav_.subnav_&.active]:text-brand-red max-960:text-[16px] max-960:py-[8px] max-960:px-[10px]", name === "electronic-services" ? "active" : undefined].filter(Boolean).join(" ")}>
                  <svg className="icon w-[18px] h-[18px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red">
                    <use href="#i-monitor" />
                  </svg>
                  <span>{t("electronicServices")}</span>
                </Link>
              </div>
            </div>
            <Link href={`/${lang}/languages/`} className={["font-bold text-[15px] text-navy relative py-[6px] px-0 whitespace-nowrap after:[content:''] after:absolute after:start-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-brand-red after:[transition:width_.25s] hover:after:w-full [.nav_&.active]:after:w-full max-960:text-[18px] min-961:max-1080:text-[14px]", page === "languages" ? "active" : undefined].filter(Boolean).join(" ")}>
              <span>{t("languages")}</span>
            </Link>
            {" "}
            <Link href={`/${lang}/faq/`} className={["font-bold text-[15px] text-navy relative py-[6px] px-0 whitespace-nowrap after:[content:''] after:absolute after:start-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-brand-red after:[transition:width_.25s] hover:after:w-full [.nav_&.active]:after:w-full max-960:text-[18px] min-961:max-1080:text-[14px]", page === "faq" ? "active" : undefined].filter(Boolean).join(" ")}>
              <span>{t("faqs")}</span>
            </Link>
            {" "}
            <Link href={`/${lang}/blog/`} className={["font-bold text-[15px] text-navy relative py-[6px] px-0 whitespace-nowrap after:[content:''] after:absolute after:start-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-brand-red after:[transition:width_.25s] hover:after:w-full [.nav_&.active]:after:w-full max-960:text-[18px] min-961:max-1080:text-[14px]", page === "blog" ? "active" : undefined].filter(Boolean).join(" ")}>
              <span>{t("blog")}</span>
            </Link>
            {" "}
            <Link href={`/${lang}/contact/`} className={["font-bold text-[15px] text-navy relative py-[6px] px-0 whitespace-nowrap after:[content:''] after:absolute after:start-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-brand-red after:[transition:width_.25s] hover:after:w-full [.nav_&.active]:after:w-full max-960:text-[18px] min-961:max-1080:text-[14px]", page === "contact" ? "active" : undefined].filter(Boolean).join(" ")}>
              <span>{t("contactUs")}</span>
            </Link>
          </nav>
          <div className="header-actions flex items-center gap-[12px] max-380:gap-[6px] min-961:max-1080:gap-[8px]">
            <a className="header-wa inline-grid place-items-center w-[38px] h-[38px] flex-[0_0_auto] rounded-[50%] bg-[#25d366] text-white [transition:transform_.2s,background_.2s] hover:bg-[#1fc35c] hover:[transform:translateY(-2px)] max-640:hidden" href="https://wa.me/962776053228" target="_blank" rel="noopener" aria-label="WhatsApp">
              <svg className="icon icon-fill w-[20px] h-[20px] flex-[0_0_auto] fill-current stroke-none [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                <use href="#s-wa" />
              </svg>
            </a>
            {" "}
            <a className="header-phone inline-flex items-center gap-[10px] font-extrabold text-[19px] text-navy whitespace-nowrap [transition:color_.2s] hover:text-brand-red" href="tel:+962776053228">
              <svg className="icon w-[38px] h-[38px] flex-[0_0_auto] fill-none stroke-current [stroke-width:2] [stroke-linecap:round] [stroke-linejoin:round] p-[9px] rounded-[50%] bg-brand-red text-white max-380:w-[34px] max-380:h-[34px] max-380:p-[8px]">
                <use href="#i-phone" />
              </svg>
              <span className="max-1340:absolute max-1340:w-[1px] max-1340:h-[1px] max-1340:overflow-hidden max-1340:[clip-path:inset(50%)] max-1340:whitespace-nowrap" dir="ltr">+962-776053228</span>
            </a>
            <Link prefetch={false} className="lang-toggle border-[3px] border-solid border-blue bg-white rounded-[999px] py-[8px] px-[14px] font-semibold text-[14px] cursor-pointer inline-flex gap-[6px] items-center text-navy [font-family:var(--f-cairo),var(--f-inter),'Cairo','Inter',sans-serif] whitespace-nowrap hover:border-blue max-380:py-[6px] max-380:px-[8px]" href={altPath}>
              <svg className="icon w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                <use href="#i-globe" />
              </svg>
              {" "}
              <span className="lt-label max-640:hidden" lang={lang === "ar" ? "en" : "ar"}>{t("jo")}</span>
              {" "}
              <span className="sr absolute w-[1px] h-[1px] overflow-hidden [clip-path:inset(50%)] whitespace-nowrap">{t("switchToArabic")}</span>
            </Link>
            {" "}
            <button className="menu-btn hidden bg-transparent [border:0px] cursor-pointer text-navy max-960:block max-960:relative max-960:z-[80]" type="button" aria-label="Menu" aria-expanded="false">
              <svg className="icon w-[28px] h-[28px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                <use href="#i-menu" />
              </svg>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
