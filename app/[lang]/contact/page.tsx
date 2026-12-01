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
  "name": "contact",
  "page": "contact",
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
          "name": "Contact Us",
          "item": "https://jrc-translation.com/en/contact/"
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
          "name": "تواصل معنا",
          "item": "https://jrc-translation.com/ar/contact/"
        }
      ]
    }
  ]
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = await getTranslations({ locale: lang, namespace: "contact" });
  return buildMetadata({ ...info, title: t("metaTitle"), description: t("metaDescription") }, lang);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  setRequestLocale(lang);
  const t = await getTranslations({ locale: lang, namespace: "contact" });
  return (
    <>
      <Sprite />
      <Header lang={lang} page="contact" name="contact" />
      <main>
        <section className="page-hero relative bg-cover bg-center text-white pt-[110px] px-0 pb-[90px] [will-change:transform,background-position] before:[content:''] before:absolute before:inset-0 before:[background:linear-gradient(90deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] ar:before:[background:linear-gradient(270deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] max-640:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)] max-640:ar:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)]" style={{ backgroundImage: "url('/assets/banner-contact.webp')", backgroundPosition: "center 30%" }}>
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto relative">
            <nav className="crumbs flex flex-wrap gap-[10px] text-[14px] text-gold opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.1s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]" aria-label="Breadcrumb">
              <Link className="text-[#c9d2ee] hover:text-blue" href={`/${lang}/`}>
                <span>{t("home")}</span>
              </Link>
              <span>/</span>
              <span>{t("contactUs")}</span>
            </nav>
            <h1 className="text-white text-[length:clamp(34px,5vw,54px)] mt-[10px] mx-0 mb-[12px] opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.25s] ar:leading-[1.45] ar:font-extrabold motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
              <span>{t("contactUs")}</span>
            </h1>
            <p className="text-[#e1e7f7] text-[20px] max-w-[640px] opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.4s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
              <span>{t("alJubaihaQueenRaniaStreet")}</span>
            </p>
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
                  <span>{t("getAFreeQuote")}</span>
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
      </main>
      <Footer lang={lang} />
      <JsonLd data={structuredData[lang]} />
      <Enhance />
    </>
  );
}
