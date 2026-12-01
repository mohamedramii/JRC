import { getTranslations } from "next-intl/server";
import Link from "next/link";
import Image from "next/image";
import type { Lang } from "@/lib/site";

export default async function Footer({ lang }: { lang: Lang }) {
  const t = await getTranslations({ locale: lang, namespace: "Footer" });
  return (
    <>
      <footer className="footer bg-blue text-white pt-[72px] text-[15.5px]">
        <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
          <div className="footer-grid grid grid-cols-[1.4fr_1fr_1fr_1.3fr] gap-[40px] pb-[50px] min-1081:grid-cols-[1.25fr_.7fr_1.75fr_1.2fr] max-1080:grid-cols-[1fr_1fr] max-640:grid-cols-[1fr]">
            <div>
              <Link href={`/${lang}/`} className="brand flex items-center gap-[12px] max-380:gap-[8px]">
                <Image className="w-[64px] h-[64px] rounded-[0px] [transition:width_.3s,height_.3s] max-640:w-[46px] max-640:h-[46px]" src="/assets/logo.svg" alt={t("altJordanRiverCenterFor")} width={52} height={52} unoptimized />
                <div className="brand-text leading-[1.25]">
                  <strong className="block font-head text-white text-[16px] max-640:text-[14px] max-380:text-[12.5px]">{t.rich("jordanRiverCenterForCertified", {
                    span: (chunks) => <span className="block">{chunks}</span>,
                  })}</strong>
                </div>
              </Link>
              <p className="mt-[18px]">
                <span>{t("aFullyLicensedCertifiedTranslation")}</span>
              </p>
              <div className="socials flex gap-[10px] mt-[20px]">
                <a className="w-[44px] h-[44px] rounded-[50%] grid place-items-center bg-[color:rgba(255,255,255,.14)] text-white [transition:background_.2s,color_.2s,transform_.2s] hover:bg-white hover:text-brand-red hover:[transform:translateY(-2px)]" href="https://www.facebook.com/jrctranslation/" target="_blank" rel="noopener" aria-label="Facebook">
                  <svg className="w-[19px] h-[19px] fill-current">
                    <use href="#s-fb" />
                  </svg>
                </a>
                {" "}
                <a className="w-[44px] h-[44px] rounded-[50%] grid place-items-center bg-[color:rgba(255,255,255,.14)] text-white [transition:background_.2s,color_.2s,transform_.2s] hover:bg-white hover:text-brand-red hover:[transform:translateY(-2px)]" href="https://www.instagram.com/jrctranslation/" target="_blank" rel="noopener" aria-label="Instagram">
                  <svg className="w-[19px] h-[19px] fill-current">
                    <use href="#s-ig" />
                  </svg>
                </a>
                {" "}
                <a className="w-[44px] h-[44px] rounded-[50%] grid place-items-center bg-[color:rgba(255,255,255,.14)] text-white [transition:background_.2s,color_.2s,transform_.2s] hover:bg-white hover:text-brand-red hover:[transform:translateY(-2px)]" href="https://www.linkedin.com/company/jordan-river-center-for-certified-translation/home/" target="_blank" rel="noopener" aria-label="LinkedIn">
                  <svg className="w-[19px] h-[19px] fill-current">
                    <use href="#s-in" />
                  </svg>
                </a>
                {" "}
                <a className="w-[44px] h-[44px] rounded-[50%] grid place-items-center bg-[color:rgba(255,255,255,.14)] text-white [transition:background_.2s,color_.2s,transform_.2s] hover:bg-white hover:text-brand-red hover:[transform:translateY(-2px)]" href="https://wa.me/962776053228" target="_blank" rel="noopener" aria-label="WhatsApp">
                  <svg className="w-[19px] h-[19px] fill-current">
                    <use href="#s-wa" />
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-white font-body text-[16px] mb-[18px] relative pb-[10px] after:[content:''] after:absolute after:bottom-0 after:start-0 after:w-[32px] after:h-[2px] after:bg-gold">
                <span>{t("quickLinks")}</span>
              </h3>
              <ul>
                <li className="mb-[10px]">
                  <Link className="hover:text-white hover:underline hover:[text-underline-offset:3px]" href={`/${lang}/`}>
                    <span>{t("home")}</span>
                  </Link>
                </li>
                <li className="mb-[10px]">
                  <Link className="hover:text-white hover:underline hover:[text-underline-offset:3px]" href={`/${lang}/about/`}>
                    <span>{t("aboutUs")}</span>
                  </Link>
                </li>
                <li className="mb-[10px]">
                  <Link className="hover:text-white hover:underline hover:[text-underline-offset:3px]" href={`/${lang}/services/`}>
                    <span>{t("ourServices")}</span>
                  </Link>
                </li>
                <li className="mb-[10px]">
                  <Link className="hover:text-white hover:underline hover:[text-underline-offset:3px]" href={`/${lang}/languages/`}>
                    <span>{t("languages")}</span>
                  </Link>
                </li>
                <li className="mb-[10px]">
                  <Link className="hover:text-white hover:underline hover:[text-underline-offset:3px]" href={`/${lang}/faq/`}>
                    <span>{t("faqs")}</span>
                  </Link>
                </li>
                <li className="mb-[10px]">
                  <Link className="hover:text-white hover:underline hover:[text-underline-offset:3px]" href={`/${lang}/blog/`}>
                    <span>{t("blog")}</span>
                  </Link>
                </li>
                <li className="mb-[10px]">
                  <Link className="hover:text-white hover:underline hover:[text-underline-offset:3px]" href={`/${lang}/contact/`}>
                    <span>{t("contactUs")}</span>
                  </Link>
                </li>
              </ul>
            </div>
            <div className="min-1081:justify-self-center">
              <h3 className="text-white font-body text-[16px] mb-[18px] relative pb-[10px] after:[content:''] after:absolute after:bottom-0 after:start-0 after:w-[32px] after:h-[2px] after:bg-gold">
                <span>{t("services")}</span>
              </h3>
              <ul>
                <li className="mb-[10px]">
                  <Link className="hover:text-white hover:underline hover:[text-underline-offset:3px]" href={`/${lang}/certified-translation-amman/`}>
                    <span>{t("translation")}</span>
                  </Link>
                </li>
                <li className="mb-[10px]">
                  <Link className="hover:text-white hover:underline hover:[text-underline-offset:3px]" href={`/${lang}/interpretation-services-jordan/`}>
                    <span>{t("interpretation")}</span>
                  </Link>
                </li>
                <li className="mb-[10px]">
                  <Link className="hover:text-white hover:underline hover:[text-underline-offset:3px]" href={`/${lang}/military-interpretation-jordan/`}>
                    <span>{t("militaryDefenseInterpretation")}</span>
                  </Link>
                </li>
                <li className="mb-[10px]">
                  <Link className="hover:text-white hover:underline hover:[text-underline-offset:3px]" href={`/${lang}/visa-immigration-translation/`}>
                    <span>{t("visaImmigrationDocumentsTranslation")}</span>
                  </Link>
                </li>
                <li className="mb-[10px]">
                  <Link className="hover:text-white hover:underline hover:[text-underline-offset:3px]" href={`/${lang}/interpretation-avsec-qhse-training/`}>
                    <span>{t("aviationSecurityAvsecQhseTraining")}</span>
                  </Link>
                </li>
                <li className="mb-[10px]">
                  <Link className="hover:text-white hover:underline hover:[text-underline-offset:3px]" href={`/${lang}/electronic-services/`}>
                    <span>{t("electronicServices")}</span>
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-body text-[16px] mb-[18px] relative pb-[10px] after:[content:''] after:absolute after:bottom-0 after:start-0 after:w-[32px] after:h-[2px] after:bg-gold">
                <span>{t("getInTouch")}</span>
              </h3>
              <ul>
                <li className="mb-[10px]">
                  <a className="hover:text-white hover:underline hover:[text-underline-offset:3px]" href="tel:+962776053228" dir="ltr">+962-776053228</a>
                </li>
                <li className="mb-[10px]">
                  <a className="hover:text-white hover:underline hover:[text-underline-offset:3px]" href="mailto:info@jrc-translation.com">info@jrc-translation.com</a>
                </li>
                <li className="mb-[10px]">
                  <a className="hover:text-white hover:underline hover:[text-underline-offset:3px]" href="https://maps.app.goo.gl/UBt6GQNepTBSjN7G9" target="_blank" rel="noopener">
                    <span>{t("queenRaniaAlAbdullahStreet")}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom border-t [border-top-style:solid] border-t-[color:rgba(255,255,255,.08)] py-[20px] px-0 pe-[90px] flex justify-between flex-wrap gap-[10px] text-[13.5px]">
            <span>© <span id="year">{new Date().getFullYear()}</span>{" "}<span>{t("jordanRiverCenterForCertified2")}</span></span>
            {" "}
            <span className="legal-links flex flex-wrap gap-y-[6px] gap-x-[22px]">
              <Link className="hover:underline" href={`/${lang}/privacy-policy/`}>
                <span>{t("privacyPolicy")}</span>
              </Link>
              <Link className="hover:underline" href={`/${lang}/terms-and-conditions/`}>
                <span>{t("termsAndConditions")}</span>
              </Link>
            </span>
            {" "}
            <span className="credit">
              <span>{t.rich("designedDevelopedByLaunchlystudio", {
                link: (chunks) => <a className="text-white font-semibold hover:underline" href="https://launchlystudio.co" target="_blank" rel="noopener">{chunks}</a>,
              })}</span>
            </span>
          </div>
        </div>
      </footer>
      <a className="fab fixed bottom-[22px] end-[22px] z-[60] w-[66px] h-[66px] rounded-[50%] bg-[#25d366] text-white grid place-items-center [box-shadow:rgba(37,211,102,.45)_0px_10px_25px] [transition:transform_.2s] hover:[transform:scale(1.08)] before:[content:''] before:absolute before:inset-0 before:rounded-[50%] before:bg-[#25d366] before:z-[-1] before:[animation:pulseRing_2.2s_ease-out_infinite] max-640:w-[56px] max-640:h-[56px] max-640:bottom-[16px] max-640:end-[16px] motion-reduce:before:[animation:none] motion-reduce:before:hidden" href="https://wa.me/962776053228" target="_blank" rel="noopener" aria-label="WhatsApp">
        <svg className="w-[36px] h-[36px] fill-white max-640:w-[30px] max-640:h-[30px]">
          <use href="#s-wa" />
        </svg>
      </a>
      {" "}
      <button className="to-top fixed bottom-[102px] end-[34px] z-[60] w-[42px] h-[42px] rounded-[50%] bg-blue text-white [border:0px] grid place-items-center cursor-pointer opacity-[0] pointer-events-none [transition:opacity_.3s] [&.show]:opacity-[1] [&.show]:pointer-events-auto max-640:bottom-[84px] max-640:end-[23px]" type="button" aria-label="Back to top">
        <svg className="icon w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
          <use href="#i-up" />
        </svg>
      </button>
      <div className="scroll-progress fixed top-0 start-0 h-[3px] w-full z-[100] [transform-origin:left_center] [transform:scaleX(0)] [background:linear-gradient(90deg,var(--blue),var(--blue),var(--gold))] pointer-events-none rtl:[transform-origin:right_center] motion-reduce:hidden" />
    </>
  );
}
