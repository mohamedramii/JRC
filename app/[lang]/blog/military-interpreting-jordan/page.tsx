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
  "name": "blog-military-interpreting-jordan",
  "page": "blog",
  "keywords": "Military interpreting services in Jordan, خدمات الترجمة الفورية العسكرية في الأردن, Certified Translation in Amman, Military Interpretation Services in Jordan, مكتب ترجمة معتمد في عمان",
  "ogImage": "/assets/blog/military-interpreting-jordan.webp",
  "article": true
};

// What search engines read about this page (breadcrumbs, questions, service or article details).
// It repeats text shown on the page: when that text changes, change it here too.
const structuredData: Record<Lang, object[]> = {
  "en": [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": "Military Interpreting Services in Jordan",
      "alternativeHeadline": "خدمات الترجمة الفورية العسكرية في الأردن",
      "keywords": [
        "Military interpreting services in Jordan",
        "خدمات الترجمة الفورية العسكرية في الأردن"
      ],
      "datePublished": "2026-11-05",
      "dateModified": "2026-11-05",
      "image": "https://jrc-translation.com/assets/blog/military-interpreting-jordan.webp",
      "description": "Military interpreting services in Jordan are a specialized service area that calls for strong language skills as well as familiarity with terminology and contexts related to military work.",
      "inLanguage": "en",
      "mainEntityOfPage": "https://jrc-translation.com/en/blog/military-interpreting-jordan/",
      "author": {
        "@type": "Organization",
        "name": "Jordan River Center for Certified Translation (JRC)"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Jordan River Center for Certified Translation (JRC)",
        "logo": {
          "@type": "ImageObject",
          "url": "https://jrc-translation.com/assets/logo.png"
        }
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
          "name": "Blog",
          "item": "https://jrc-translation.com/en/blog/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Military Interpreting Services in Jordan",
          "item": "https://jrc-translation.com/en/blog/military-interpreting-jordan/"
        }
      ]
    }
  ],
  "ar": [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": "خدمات الترجمة الفورية العسكرية في الأردن",
      "alternativeHeadline": "Military Interpreting Services in Jordan",
      "keywords": [
        "Military interpreting services in Jordan",
        "خدمات الترجمة الفورية العسكرية في الأردن"
      ],
      "datePublished": "2026-11-05",
      "dateModified": "2026-11-05",
      "image": "https://jrc-translation.com/assets/blog/military-interpreting-jordan.webp",
      "description": "وتُعدّ خدمات الترجمة الفورية العسكرية في الأردن من الخدمات المتخصصة التي تتطلب فهمًا لغويًا دقيقًا، إلى جانب الإلمام بالمصطلحات والسياقات المرتبطة بالعمل العسكري.",
      "inLanguage": "ar",
      "mainEntityOfPage": "https://jrc-translation.com/ar/blog/military-interpreting-jordan/",
      "author": {
        "@type": "Organization",
        "name": "مركز نهر الأردن للترجمة المعتمدة"
      },
      "publisher": {
        "@type": "Organization",
        "name": "مركز نهر الأردن للترجمة المعتمدة",
        "logo": {
          "@type": "ImageObject",
          "url": "https://jrc-translation.com/assets/logo.png"
        }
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
          "name": "المدونة",
          "item": "https://jrc-translation.com/ar/blog/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "خدمات الترجمة الفورية العسكرية في الأردن",
          "item": "https://jrc-translation.com/ar/blog/military-interpreting-jordan/"
        }
      ]
    }
  ]
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = await getTranslations({ locale: lang, namespace: "blogMilitaryInterpretingJordan" });
  return buildMetadata({ ...info, title: t("metaTitle"), description: t("metaDescription") }, lang);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  setRequestLocale(lang);
  const t = await getTranslations({ locale: lang, namespace: "blogMilitaryInterpretingJordan" });
  return (
    <>
      <Sprite />
      <Header lang={lang} page="blog" name="blog-military-interpreting-jordan" />
      <main>
        <section className="page-hero relative bg-cover bg-center text-white pt-[110px] px-0 pb-[90px] [will-change:transform,background-position] before:[content:''] before:absolute before:inset-0 before:[background:linear-gradient(90deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] ar:before:[background:linear-gradient(270deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] max-640:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)] max-640:ar:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)]" style={{ backgroundImage: "url('/assets/blog/military-interpreting-jordan.webp')", backgroundPosition: "center 30%" }}>
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto relative">
            <nav className="crumbs flex flex-wrap gap-[10px] text-[14px] text-gold opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.1s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]" aria-label="Breadcrumb">
              <Link className="text-[#c9d2ee] hover:text-blue" href={`/${lang}/`}>
                <span>{t("home")}</span>
              </Link>
              <span>/</span>
              <Link className="text-[#c9d2ee] hover:text-blue" href={`/${lang}/blog/`}>
                <span>{t("blog")}</span>
              </Link>
              <span>/</span>
              <span>{t("militaryInterpretingServicesInJordan")}</span>
            </nav>
            <h1 className="text-white text-[length:clamp(34px,5vw,54px)] mt-[10px] mx-0 mb-[12px] opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.25s] ar:leading-[1.45] ar:font-extrabold motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
              <span>{t("militaryInterpretingServicesInJordan")}</span>
            </h1>
            <p className="post-meta text-[#e1e7f7] text-[20px] max-w-[640px] opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.4s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]"><time dateTime="2026-11-05"><span>{t("n5November2026")}</span></time> · <span>{t("n3MinRead")}</span></p>
          </div>
        </section>
        <section className="section py-[96px] px-0 max-640:py-[70px] max-640:px-0">
          <div className="container post-layout w-[min(1200px,100%_-_32px)] mx-auto grid grid-cols-[minmax(0px,1fr)_300px] gap-[48px] [align-items:start] max-960:grid-cols-[1fr]">
            <article className="post" data-post="military-interpreting-jordan">
              <Image className="post-cover w-full h-auto rounded-card [box-shadow:var(--shadow-card)] mb-[34px] aspect-[16/9] object-cover" src="/assets/blog/military-interpreting-jordan.webp" sizes="(max-width: 960px) 100vw, 820px" alt={t("altMilitaryInterpreterWorkingWith")} width={2560} height={1440} loading="eager" />
              <div className="post-body text-[18.5px] leading-[1.85] text-ink max-640:text-[17px]">
                <p className="mb-[18px]">{t("militaryEnvironmentsRequireAHigh")}</p>
                <p className="mb-[18px]">{t("militaryInterpretingServicesInJordan2")}</p>
                <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("whatIsMilitaryInterpreting")}</h2>
                <p className="mb-[18px]">{t("militaryInterpretingIsTheOral")}</p>
                <p className="mb-[18px]">{t("unlikeWrittenTranslationInterpretingDoes")}</p>
                <p className="mb-[18px]">{t("theseSkillsAreEspeciallyImportant")}</p>
                <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("whenAreMilitaryInterpretingServices")}</h2>
                <p className="mb-[18px]">{t("militaryInterpretingMayBeRequired")}</p>
                <ul className="mt-0 mx-0 mb-[20px]">
                  <li className="relative ps-[22px] mb-[10px] before:[content:''] before:absolute before:start-0 before:top-[.75em] before:w-[7px] before:h-[7px] before:rounded-[50%] before:bg-blue">{t("meetingsAndCoordinationBetweenMultilingual")}</li>
                  <li className="relative ps-[22px] mb-[10px] before:[content:''] before:absolute before:start-0 before:top-[.75em] before:w-[7px] before:h-[7px] before:rounded-[50%] before:bg-blue">{t("jointTrainingSessionsAndExercises")}</li>
                  <li className="relative ps-[22px] mb-[10px] before:[content:''] before:absolute before:start-0 before:top-[.75em] before:w-[7px] before:h-[7px] before:rounded-[50%] before:bg-blue">{t("internationalMilitaryConferencesAndSeminars")}</li>
                  <li className="relative ps-[22px] mb-[10px] before:[content:''] before:absolute before:start-0 before:top-[.75em] before:w-[7px] before:h-[7px] before:rounded-[50%] before:bg-blue">{t("officialMeetingsAndReciprocalVisits")}</li>
                  <li className="relative ps-[22px] mb-[10px] before:[content:''] before:absolute before:start-0 before:top-[.75em] before:w-[7px] before:h-[7px] before:rounded-[50%] before:bg-blue">{t("briefingsAndProfessionalDiscussions")}</li>
                  <li className="relative ps-[22px] mb-[10px] before:[content:''] before:absolute before:start-0 before:top-[.75em] before:w-[7px] before:h-[7px] before:rounded-[50%] before:bg-blue">{t("activitiesRequiringDirectCommunicationBetween")}</li>
                </ul>
                <p className="mb-[18px]">{t("theAppropriateInterpretingModeDepends")}</p>
                <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("whatIsTheDifferenceBetween")}</h2>
                <h3 className="text-[19px] mt-[26px] mx-0 mb-[8px] font-body font-bold ar:leading-[1.45]">{t("consecutiveInterpreting")}</h3>
                <p className="mb-[18px]">{t("inConsecutiveInterpretingTheSpeaker")}</p>
                <h3 className="text-[19px] mt-[26px] mx-0 mb-[8px] font-body font-bold ar:leading-[1.45]">{t("simultaneousInterpreting")}</h3>
                <p className="mb-[18px]">{t("inSimultaneousInterpretingTheInterpreter")}</p>
                <p className="mb-[18px]">{t("theAppropriateModeIsSelected")}</p>
                <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("whatSkillsDoesMilitaryInterpreting")}</h2>
                <p className="mb-[18px]">{t("militaryInterpretingCallsForA")}</p>
                <ul className="mt-0 mx-0 mb-[20px]">
                  <li className="relative ps-[22px] mb-[10px] before:[content:''] before:absolute before:start-0 before:top-[.75em] before:w-[7px] before:h-[7px] before:rounded-[50%] before:bg-blue">{t("proficiencyInTheLanguagesUsed")}</li>
                  <li className="relative ps-[22px] mb-[10px] before:[content:''] before:absolute before:start-0 before:top-[.75em] before:w-[7px] before:h-[7px] before:rounded-[50%] before:bg-blue">{t("understandingSpecializedMilitaryTerminologyIn")}</li>
                  <li className="relative ps-[22px] mb-[10px] before:[content:''] before:absolute before:start-0 before:top-[.75em] before:w-[7px] before:h-[7px] before:rounded-[50%] before:bg-blue">{t("theAbilityToListenAnalyze")}</li>
                  <li className="relative ps-[22px] mb-[10px] before:[content:''] before:absolute before:start-0 before:top-[.75em] before:w-[7px] before:h-[7px] before:rounded-[50%] before:bg-blue">{t("accuracyAndImpartialityThroughoutThe")}</li>
                  <li className="relative ps-[22px] mb-[10px] before:[content:''] before:absolute before:start-0 before:top-[.75em] before:w-[7px] before:h-[7px] before:rounded-[50%] before:bg-blue">{t("aResponsibleAndProfessionalApproach")}</li>
                  <li className="relative ps-[22px] mb-[10px] before:[content:''] before:absolute before:start-0 before:top-[.75em] before:w-[7px] before:h-[7px] before:rounded-[50%] before:bg-blue">{t("preparationToUnderstandTheEvent")}</li>
                </ul>
                <p className="mb-[18px]">{t("preparationBeforeAnEventIs")}</p>
                <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("theImportanceOfConfidentialityAnd")}</h2>
                <p className="mb-[18px]">{t("someMilitaryEventsMayInvolve")}</p>
                <p className="mb-[18px]">{t("itIsImportantToAgree")}</p>
                <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("militaryInterpretingServicesInJordan")}</h2>
                <p className="mb-[18px]">{t("multilingualMilitaryEventsRequireCareful")}</p>
                <p className="mb-[18px]">{t.rich("jordanRiverCenterForCertified", {
                  link: (chunks) => <Link className="text-blue font-semibold underline [text-underline-offset:3px]" href={`/${lang}/military-interpretation-jordan/`}>{chunks}</Link>,
                })}</p>
                <p className="mb-[18px]">{t.rich("toInquireAboutMilitaryInterpreting", {
                  link: (chunks) => <Link className="text-blue font-semibold underline [text-underline-offset:3px]" href={`/${lang}/contact/`}>{chunks}</Link>,
                })}</p>
              </div>
              <div className="post-actions flex items-center justify-between gap-[18px] flex-wrap my-[40px] mx-0 py-[18px] px-0 border-t [border-top-style:solid] border-t-line border-b [border-bottom-style:solid] border-b-line max-640:flex-col max-640:items-start">
                <button type="button" className="like-btn inline-flex items-center gap-[8px] border-[1.5px] border-solid border-line bg-white rounded-[999px] py-[9px] px-[18px] [font-style:inherit] [font-variant:inherit] [font-stretch:inherit] text-[length:inherit] leading-[inherit] [font-family:inherit] [font-optical-sizing:inherit] [font-size-adjust:inherit] [font-kerning:inherit] [font-feature-settings:inherit] [font-variation-settings:inherit] [font-language-override:inherit] font-semibold text-navy cursor-pointer [transition:border-color_.2s,background_.2s,color_.2s] hover:border-[#e0245e] [&[aria-pressed=true]]:bg-[#fdeef3] [&[aria-pressed=true]]:border-[#e0245e]" aria-pressed="false">
                  <svg className="icon w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-[#e0245e] [transition:transform_.25s] [.like-btn[aria-pressed=true]_&]:fill-[#e0245e] [.like-btn[aria-pressed=true]_&]:[transform:scale(1.15)]">
                    <use href="#i-heart" />
                  </svg>
                  {" "}
                  <span>{t("like")}</span>
                  {" "}
                  <span className="like-count text-muted font-medium">0</span>
                </button>
                <div className="share flex items-center gap-[8px] flex-wrap">
                  <span className="share-label font-semibold text-navy me-[4px]">
                    <span>{t("share")}</span>
                  </span>
                  {" "}
                  <a className="share-btn w-[38px] h-[38px] rounded-[50%] grid place-items-center bg-bg-soft text-navy [border:0px] cursor-pointer [transition:background_.2s,color_.2s,transform_.2s] hover:bg-[#25d366] hover:text-white hover:[transform:translateY(-2px)]" data-share="whatsapp" href="#" aria-label="WhatsApp">
                    <svg className="w-[16px] h-[16px] fill-current">
                      <use href="#s-wa" />
                    </svg>
                  </a>
                  {" "}
                  <a className="share-btn w-[38px] h-[38px] rounded-[50%] grid place-items-center bg-bg-soft text-navy [border:0px] cursor-pointer [transition:background_.2s,color_.2s,transform_.2s] hover:bg-blue hover:text-white hover:[transform:translateY(-2px)]" data-share="facebook" href="#" aria-label="Facebook">
                    <svg className="w-[16px] h-[16px] fill-current">
                      <use href="#s-fb" />
                    </svg>
                  </a>
                  {" "}
                  <a className="share-btn w-[38px] h-[38px] rounded-[50%] grid place-items-center bg-bg-soft text-navy [border:0px] cursor-pointer [transition:background_.2s,color_.2s,transform_.2s] hover:bg-blue hover:text-white hover:[transform:translateY(-2px)]" data-share="linkedin" href="#" aria-label="LinkedIn">
                    <svg className="w-[16px] h-[16px] fill-current">
                      <use href="#s-in" />
                    </svg>
                  </a>
                  {" "}
                  <a className="share-btn w-[38px] h-[38px] rounded-[50%] grid place-items-center bg-bg-soft text-navy [border:0px] cursor-pointer [transition:background_.2s,color_.2s,transform_.2s] hover:bg-blue hover:text-white hover:[transform:translateY(-2px)]" data-share="x" href="#" aria-label="X">
                    <svg className="w-[16px] h-[16px] fill-current" viewBox="0 0 24 24">
                      <path d="M18.2 2.5h3.4l-7.4 8.4 8.7 11.6h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.8 2.5h7l4.8 6.4zm-1.2 18h1.9L7.1 4.4H5.1z" />
                    </svg>
                  </a>
                  {" "}
                  <button type="button" className="share-btn w-[38px] h-[38px] rounded-[50%] grid place-items-center bg-bg-soft text-navy [border:0px] cursor-pointer [transition:background_.2s,color_.2s,transform_.2s] hover:bg-blue hover:text-white hover:[transform:translateY(-2px)]" data-share="copy" aria-label="Copy link">
                    <svg className="icon w-[16px] h-[16px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]">
                      <use href="#i-link" />
                    </svg>
                  </button>
                  {" "}
                  <span className="share-copied text-[13px] text-blue font-semibold" hidden>
                    <span>{t("linkCopied")}</span>
                  </span>
                </div>
              </div>
            </article>
            <aside className="post-aside sticky top-[100px] grid gap-[18px] max-960:static">
              <div className="aside-card bg-blue text-white rounded-card py-[28px] px-[24px] grid gap-[12px]">
                <h3 className="text-white text-[20px] ar:leading-[1.45]">
                  <span>{t("militaryInterpretationServices")}</span>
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
                  <span>{t("whatsappUs")}</span>
                </a>
                {" "}
                <Link href={`/${lang}/contact/`} className="btn btn-quote btn-lg inline-flex items-center gap-[12px] py-[15px] px-[16px] rounded-[999px] font-bold text-[17px] [transition:transform_.2s,background_.2s,color_.2s,box-shadow_.2s] cursor-pointer [border:0px] [font-family:inherit] relative overflow-hidden isolate bg-brand-red text-white [box-shadow:rgba(225,29,46,.35)_0px_10px_26px] justify-center whitespace-nowrap after:[content:''] after:absolute after:top-0 after:bottom-0 after:left-[-75%] after:w-[50%] after:z-[-1] after:[background:linear-gradient(120deg,transparent,rgba(255,255,255,.35),transparent)] after:[transform:skewX(-20deg)] after:[transition:left_.6s] after:pointer-events-none hover:after:left-[125%] rtl:after:left-auto rtl:after:right-[-75%] rtl:after:[transform:skewX(20deg)] rtl:after:[transition:right_.6s] rtl:hover:after:left-auto rtl:hover:after:right-[125%] hover:bg-[#c4142a] hover:[transform:translateY(-2px)] motion-reduce:after:hidden">
                  <span>{t("requestInterpreters")}</span>
                </Link>
              </div>
              <Link href={`/${lang}/blog/`} className="back-link inline-flex items-center gap-[8px] font-semibold text-navy">
                <svg className="icon flip back w-[1.1em] h-[1.1em] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] [transform:scaleX(-1)] ar:[transform:none]">
                  <use href="#i-arrow" />
                </svg>
                <span>{t("allArticles")}</span>
              </Link>
            </aside>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
      <JsonLd data={structuredData[lang]} />
      <Enhance />
    </>
  );
}
