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
  "name": "terms-and-conditions",
  "page": "legal",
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
          "name": "Terms and Conditions",
          "item": "https://jrc-translation.com/en/terms-and-conditions/"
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
          "name": "الشروط والأحكام",
          "item": "https://jrc-translation.com/ar/terms-and-conditions/"
        }
      ]
    }
  ]
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = await getTranslations({ locale: lang, namespace: "termsAndConditions" });
  return buildMetadata({ ...info, title: t("metaTitle"), description: t("metaDescription") }, lang);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  setRequestLocale(lang);
  const t = await getTranslations({ locale: lang, namespace: "termsAndConditions" });
  return (
    <>
      <Sprite />
      <Header lang={lang} page="legal" name="terms-and-conditions" />
      <main>
        <section className="page-hero plain relative text-white pt-[84px] px-0 pb-[64px] [will-change:transform,background-position] bg-blue before:[content:''] before:absolute before:inset-0 before:[background:linear-gradient(90deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] before:hidden ar:before:[background:linear-gradient(270deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] max-640:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)] max-640:ar:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)]">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto relative">
            <nav className="crumbs flex flex-wrap gap-[10px] text-[14px] text-white opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.1s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]" aria-label="Breadcrumb">
              <Link className="text-white" href={`/${lang}/`}>
                <span>{t("home")}</span>
              </Link>
              <span>/</span>
              <span>{t("termsAndConditions")}</span>
            </nav>
            <h1 className="text-white text-[length:clamp(34px,5vw,54px)] mt-[10px] mx-0 mb-[12px] opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.25s] ar:leading-[1.45] ar:font-extrabold motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
              <span>{t("termsAndConditions")}</span>
            </h1>
          </div>
        </section>
        <section className="section py-[96px] px-0 max-640:py-[70px] max-640:px-0">
          <div className="container legal w-[min(1200px,100%_-_32px)] mx-auto max-w-[860px]">
            <div className="post-body text-[18.5px] leading-[1.85] text-ink max-640:text-[17px]">
              <p className="mb-[18px]">{t("theseTermsAndConditionsGovern")}</p>
              <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("n1WebsiteInformation")}</h2>
              <p className="mb-[18px]">{t("theWebsiteProvidesGeneralInformation")}</p>
              <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("n2ServiceRequestsAndQuotations")}</h2>
              <p className="mb-[18px]">{t("submittingAnInquiryOrRequest")}</p>
              <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("n3ClientResponsibilities")}</h2>
              <p className="mb-[18px]">{t("youAreResponsibleForProviding")}</p>
              <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("n4TranslationAndAcceptanceBy")}</h2>
              <p className="mb-[18px]">{t("weAimToProvideProfessional")}</p>
              <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("n5FeesPaymentAndDelivery")}</h2>
              <p className="mb-[18px]">{t("feesPaymentTermsDeliveryMethod")}</p>
              <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("n6Confidentiality")}</h2>
              <p className="mb-[18px]">{t("weTreatClientDocumentsAnd")}</p>
              <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("n7WebsiteUseAndIntellectual")}</h2>
              <p className="mb-[18px]">{t("youMayUseTheWebsite")}</p>
              <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("n8ThirdPartyLinks")}</h2>
              <p className="mb-[18px]">{t("linksToThirdPartyWebsites")}</p>
              <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("n9DisclaimerAndLimitation")}</h2>
              <p className="mb-[18px]">{t("toTheExtentPermittedBy")}</p>
              <h2 className="text-[length:clamp(22px,3vw,28px)] mt-[40px] mx-0 mb-[14px] ar:leading-[1.45] ar:font-extrabold">{t("n10ChangesGoverningLawAnd")}</h2>
              <p className="mb-[18px]">{t("weMayReviseTheseTerms")}</p>
              <p className="mb-[18px]">{t("effectiveDateNovember102026")}</p>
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
