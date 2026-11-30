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
  "name": "faq",
  "page": "faq",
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
          "name": "FAQs",
          "item": "https://jrc-translation.com/en/faq/"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the best translation office in Jordan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The best translation office for you is one that is officially licensed, provides certified translation accepted by official authorities, ministries, and embassies, and works to strict standards of accuracy and confidentiality. Jordan River Center for Certified Translation (JRC) has been a fully licensed translation company in Amman since 2017, offering certified, legal, and notarized translation, professional and military interpretation, and electronic government services."
          }
        },
        {
          "@type": "Question",
          "name": "What makes JRC a trusted translation office in Jordan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Jordan River Center for Certified Translation (JRC) has been a fully licensed translation company in Amman since 2017, operating in accordance with the laws of the Hashemite Kingdom of Jordan. We work to the highest standards of accuracy, confidentiality, professionalism, reliability, and punctuality, and we specialize in military, defense, and security interpretation."
          }
        },
        {
          "@type": "Question",
          "name": "Which languages do you translate?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Arabic – English, Arabic – Spanish, Arabic – German, Kurdish – English, Bengali – English, and Urdu – English. Other languages are available upon request."
          }
        },
        {
          "@type": "Question",
          "name": "Do you translate military documents and training materials?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We translate military manuals and field guides, military training materials and training programs, and specialized terminology and content in the military, defense, and security fields."
          }
        },
        {
          "@type": "Question",
          "name": "What are translation prices in Jordan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Translation prices in Jordan vary from one office to another and depend on the document type, the number of pages, the language pair, the level of specialization, the delivery time, and whether notarization at the Notary Public is needed. At JRC we offer competitive prices and a free, no-obligation quote: send us your document on WhatsApp and we will reply with the exact price."
          }
        },
        {
          "@type": "Question",
          "name": "How long does a translation take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the number of pages and the type of document. Short personal documents such as certificates are usually quicker than long legal, technical, or academic files. Tell us your deadline when you request a quote and we will confirm the delivery time."
          }
        },
        {
          "@type": "Question",
          "name": "What is a certified translation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A certified translation is an accurate translation of an official document, prepared by a certified translator and stamped and signed so it can be submitted to official authorities, ministries, courts, and embassies."
          }
        },
        {
          "@type": "Question",
          "name": "Are your translations accepted by embassies and government entities?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We provide certified legal translation for official authorities, ministries, and embassies in Jordan. Requirements can differ from one entity to another, so check whether the receiving entity also needs notarization or attestation, and we will advise you on the right steps."
          }
        },
        {
          "@type": "Question",
          "name": "Do you provide translation and notarization at the Notary Public?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We provide notarized translation services, including translation and notarization of powers of attorney and of civil and Sharia court documents."
          }
        },
        {
          "@type": "Question",
          "name": "Can you help with visa, immigration, and family reunification files?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We translate and prepare visa documents and applications, immigration and family reunification files, and U.S. visa lottery applications."
          }
        },
        {
          "@type": "Question",
          "name": "Can you complete government transactions for me online?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Our electronic services include filling out government forms, following up on transactions, booking appointments with ministries, paying fees online, support with the Sanad app, and attestation of official documents."
          }
        },
        {
          "@type": "Question",
          "name": "How do I send my documents or request a quote?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Send a clear copy of your document on WhatsApp at +962-776053228, email it to info@jrc-translation.com, use the quote form on our Contact page, or visit our office."
          }
        },
        {
          "@type": "Question",
          "name": "What distinguishes Jordan River Center for Certified Translation (JRC) from other translation providers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "JRC stands out for its ability to provide qualified military interpreters specializing in simultaneous and consecutive interpreting to support military training courses, joint military exercises, field training activities, security training programs, official meetings, and international events. We recruit and select qualified interpreters based on the specific requirements and nature of each assignment, ensuring effective communication and reliable language support in demanding military and security environments. Our services are delivered with a strong commitment to accuracy, professionalism, and confidentiality. In addition, JRC provides certified written translation and specialized language services, offering comprehensive language solutions to meet the needs of government entities, international organizations, and defense and security contractors operating in Jordan and the wider region."
          }
        },
        {
          "@type": "Question",
          "name": "What services does Jordan River Center for Certified Translation offer?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We provide certified and legal translation, interpretation services, military, security and defense interpretation, translation of visa and immigration documents, specialized language services for aviation security training courses, as well as electronic services."
          }
        },
        {
          "@type": "Question",
          "name": "Do you provide translation of official documents?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We translate a wide range of official documents and records in accordance with the requirements of the relevant authority to which the documents will be submitted."
          }
        },
        {
          "@type": "Question",
          "name": "Do you provide military, security and defense translation services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We provide military consecutive and simultaneous interpretation, as well as specialized language services for military, security and defense training programs, exercises, meetings, and events."
          }
        },
        {
          "@type": "Question",
          "name": "Where is Jordan River Center for Certified Translation located?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The center is located in Jubaiha, Queen Rania Street, opposite North Amman Court. We receive client requests both in person and electronically, depending on the nature of the service."
          }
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
          "name": "الأسئلة الشائعة",
          "item": "https://jrc-translation.com/ar/faq/"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "ما هو أفضل مكتب ترجمة في الأردن؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "أفضل مكتب ترجمة لك هو المكتب المرخّص رسميًا، الذي يقدّم ترجمة معتمدة لدى الجهات الرسمية والوزارات والسفارات، ويلتزم بمعايير صارمة من الدقة والسرية. مركز نهر الأردن للترجمة المعتمدة (JRC) شركة ترجمة مرخصة بالكامل في عمّان منذ عام 2017، ويقدّم الترجمة المعتمدة والقانونية والموثقة لدى الكاتب العدل، والترجمة الفورية الاحترافية والعسكرية، والخدمات الإلكترونية الحكومية."
          }
        },
        {
          "@type": "Question",
          "name": "ما الذي يجعل مركز نهر الأردن للترجمة المعتمدة مكتب ترجمة موثوقًا في الأردن؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "مركز نهر الأردن للترجمة المعتمدة (JRC) شركة ترجمة مرخصة بالكامل في عمّان منذ عام 2017، وتعمل وفقًا لقوانين المملكة الأردنية الهاشمية. نلتزم بأعلى معايير الدقة والسرية والاحترافية والموثوقية والالتزام بالمواعيد، ونتميز بالتخصص في الترجمة الفورية العسكرية والدفاعية والأمنية."
          }
        },
        {
          "@type": "Question",
          "name": "ما اللغات التي تترجمون منها وإليها؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "العربية – الإنجليزية، العربية – الإسبانية، العربية – الألمانية، الكردية – الإنجليزية، البنغالية – الإنجليزية، والأردية – الإنجليزية، ولغات أخرى متاحة عند الطلب."
          }
        },
        {
          "@type": "Question",
          "name": "هل تترجمون الوثائق والمواد التدريبية العسكرية؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نعم، نترجم الكتيبات والأدلة العسكرية، والمواد والبرامج التدريبية العسكرية، والمصطلحات والمحتوى المتخصص في المجالات العسكرية والدفاعية والأمنية."
          }
        },
        {
          "@type": "Question",
          "name": "ما هي أسعار الترجمة في الأردن؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "تختلف أسعار الترجمة في الأردن من مكتب لآخر، وتعتمد على نوع الوثيقة وعدد الصفحات والزوج اللغوي ومستوى التخصص وموعد التسليم، وما إذا كانت الوثيقة تحتاج إلى تصديق لدى الكاتب العدل. في مركز نهر الأردن للترجمة المعتمدة نقدّم أسعارًا تنافسية وعرض سعر مجاني دون أي التزام: أرسل لنا وثيقتك عبر واتساب وسنرد عليك بالسعر الدقيق."
          }
        },
        {
          "@type": "Question",
          "name": "كم تستغرق الترجمة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يعتمد ذلك على عدد الصفحات ونوع الوثيقة؛ فالوثائق الشخصية القصيرة مثل الشهادات تُنجز عادةً بشكل أسرع من الملفات القانونية أو التقنية أو الأكاديمية الطويلة. أخبرنا بموعدك المطلوب عند طلب عرض السعر وسنؤكد لك موعد التسليم."
          }
        },
        {
          "@type": "Question",
          "name": "ما هي الترجمة المعتمدة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "الترجمة المعتمدة هي ترجمة دقيقة لوثيقة رسمية يُعدّها مترجم معتمد، وتُختم وتُوقّع لتقديمها إلى الجهات الرسمية والوزارات والمحاكم والسفارات."
          }
        },
        {
          "@type": "Question",
          "name": "هل تُقبل ترجماتكم لدى السفارات والجهات الحكومية؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نقدّم ترجمة قانونية معتمدة لدى الجهات الرسمية والوزارات والسفارات في الأردن. قد تختلف المتطلبات من جهة لأخرى، لذا يُنصح بالتأكد مما إذا كانت الجهة المستلمة تطلب تصديقًا إضافيًا، وسنرشدك إلى الخطوات المناسبة."
          }
        },
        {
          "@type": "Question",
          "name": "هل تقدمون خدمة الترجمة والتصديق لدى الكاتب العدل؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نعم، نقدّم خدمات الترجمة الموثقة لدى الكاتب العدل، بما في ذلك ترجمة وتصديق الوكالات ووثائق المحاكم النظامية والشرعية."
          }
        },
        {
          "@type": "Question",
          "name": "هل تساعدون في ملفات التأشيرات والهجرة ولمّ الشمل؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نعم، نترجم ونجهّز وثائق وطلبات التأشيرات، ومعاملات الهجرة ولمّ الشمل، وطلبات اللوتري الأمريكي."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكنكم إنجاز معاملاتي الحكومية إلكترونيًا؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نعم، تشمل خدماتنا الإلكترونية تعبئة النماذج الحكومية، ومتابعة المعاملات، وحجز المواعيد لدى الوزارات، ودفع الرسوم إلكترونيًا، وتقديم الدعم في استخدام تطبيق سند، وتصديق الوثائق الرسمية."
          }
        },
        {
          "@type": "Question",
          "name": "كيف أرسل وثائقي أو أطلب عرض سعر؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "أرسل نسخة واضحة من وثيقتك عبر واتساب على الرقم +962-776053228 ، أو عبر البريد الإلكتروني info@jrc-translation.com، أو من خلال نموذج طلب عرض السعر في صفحة تواصل معنا، أو تفضّل بزيارة مكتبنا."
          }
        },
        {
          "@type": "Question",
          "name": "بماذا يتميز مركز نهر الأردن للترجمة المعتمدة عن غيره من مراكز الترجمة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يتميز مركز نهر الأردن للترجمة المعتمدة بقدرته على توفير مترجمين فوريين وتتابعيين متخصصين في المجالات العسكرية والأمنية، لتغطية الدورات التدريبية والتمارين العسكرية المشتركة، والتدريبات الميدانية، والبرامج الأمنية، والاجتماعات والفعاليات الدولية. ويعتمد المركز على استقطاب المترجمين المؤهلين واختيارهم وفقًا لمتطلبات كل مهمة وطبيعتها، بما يضمن توفير الدعم اللغوي اللازم للتواصل الفعّال بين المشاركين، مع الالتزام بأعلى معايير الدقة والمهنية والسرية. كما يقدم المركز خدمات الترجمة التحريرية والمعتمدة، موفرًا حلولًا لغوية متكاملة تلبي احتياجات الجهات الحكومية والمتعاقدين الدوليين والمؤسسات العاملة في الأردن والمنطقة."
          }
        },
        {
          "@type": "Question",
          "name": "ما الخدمات التي يقدمها مركز نهر الأردن للترجمة المعتمدة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نقدم خدمات الترجمة المعتمدة والقانونية، والترجمة الفورية، والترجمة الفورية العسكرية والأمنية والدفاعية، وترجمة وثائق والتأشيرات والهجرة، الخدمات اللغوية المتخصصة لدورات أمن الطيران، إلى جانب الخدمات الالكترونية."
          }
        },
        {
          "@type": "Question",
          "name": "هل تقدمون خدمة ترجمة الوثائق الرسمية؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نعم، نقدم ترجمة للعديد من الوثائق والمستندات الرسمية وفق متطلبات الجهة التي ستقدم إليها الوثيقة."
          }
        },
        {
          "@type": "Question",
          "name": "هل تقدمون خدمات الترجمة العسكرية والأمنية والدفاعية ؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نعم، نقدم خدمات الترجمة العسكرية الفورية والتتابعية والخدمات اللغوية المتخصصة للبرامج التدريبية والتمارين والاجتماعات والفعاليات العسكرية والأمنية والدفاعية."
          }
        },
        {
          "@type": "Question",
          "name": "أين يقع مركز نهر الأردن للترجمة المعتمدة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يقع المركز في الجبيهة، شارع الملكة رانيا – مقابل محكمة شمال عمّان، ويستقبل طلبات العملاء حضوريًا وإلكترونيًا وفق طبيعة الخدمة."
          }
        }
      ]
    }
  ]
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = await getTranslations({ locale: lang, namespace: "faq" });
  return buildMetadata({ ...info, title: t("metaTitle"), description: t("metaDescription") }, lang);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  setRequestLocale(lang);
  const t = await getTranslations({ locale: lang, namespace: "faq" });
  return (
    <>
      <Sprite />
      <Header lang={lang} page="faq" name="faq" />
      <main>
        <section className="page-hero relative bg-cover bg-center text-white pt-[110px] px-0 pb-[90px] [will-change:transform,background-position] [background-image:var(--img)] before:[content:''] before:absolute before:inset-0 before:[background:linear-gradient(90deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] ar:before:[background:linear-gradient(270deg,rgba(11,22,64,.85)_0%,rgba(11,22,64,.45)_55%,rgba(11,22,64,.15)_100%)] rtl:[background-image:var(--img-rtl)] max-900:[background-image:var(--img-sm)] max-900:rtl:[background-image:var(--img-rtl-sm)] max-640:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)] max-640:ar:before:[background:linear-gradient(rgba(11,22,64,.72)_0%,rgba(11,22,64,.86)_100%)]" style={{ "--img": "url('/assets/banner-faq-desk.webp')", "--img-rtl": "url('/assets/banner-faq-desk-rtl.webp')", "--img-sm": "url('/assets/banner-faq-desk-sm.webp')", "--img-rtl-sm": "url('/assets/banner-faq-desk-rtl-sm.webp')", backgroundPosition: "center 45%" } as React.CSSProperties}>
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto relative">
            <nav className="crumbs flex flex-wrap gap-[10px] text-[14px] text-gold opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.1s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]" aria-label="Breadcrumb">
              <Link className="text-[#c9d2ee] hover:text-blue" href={`/${lang}/`}>
                <span>{t("home")}</span>
              </Link>
              <span>/</span>
              <span>{t("faqs")}</span>
            </nav>
            <h1 className="text-white text-[length:clamp(34px,5vw,54px)] mt-[10px] mx-0 mb-[12px] opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.25s] ar:leading-[1.45] ar:font-extrabold motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
              <span>{t("frequentlyAskedQuestions")}</span>
            </h1>
            <p className="text-[#e1e7f7] text-[20px] max-w-[640px] opacity-[0] [animation-duration:.8s] [animation-timing-function:cubic-bezier(.2,.7,.2,1)] [animation-iteration-count:1] [animation-direction:normal] [animation-fill-mode:forwards] [animation-play-state:running] [animation-name:fadeUp] [animation-timeline:auto] [animation-range-start:normal] [animation-range-end:normal] [animation-delay:.4s] motion-reduce:[animation-duration:auto] motion-reduce:[animation-timing-function:ease] motion-reduce:[animation-iteration-count:1] motion-reduce:[animation-direction:normal] motion-reduce:[animation-fill-mode:none] motion-reduce:[animation-play-state:running] motion-reduce:[animation-name:none] motion-reduce:[animation-timeline:auto] motion-reduce:[animation-range-start:normal] motion-reduce:[animation-range-end:normal] motion-reduce:opacity-[1]">
              <span>{t("answersToTheQuestionsWe")}</span>
            </p>
          </div>
        </section>
        <section className="section py-[96px] px-0 max-640:py-[70px] max-640:px-0">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
            <div className="faq-list max-w-[900px] mx-auto grid gap-[14px]">
              <details className="faq-item reveal bg-white border border-solid border-line rounded-card open:[box-shadow:var(--shadow-card)] open:border-transparent" open>
                <summary className="[list-style:none] cursor-pointer py-[20px] px-[24px] flex items-center justify-between gap-[16px] font-bold text-navy text-[18px] [&::-webkit-details-marker]:hidden max-640:py-[16px] max-640:px-[18px] max-640:text-[16.5px]">
                  <span>{t("whatIsTheBestTranslation")}</span>
                  <span className="faq-icon flex-[0_0_auto] w-[28px] h-[28px] rounded-[50%] bg-[color:rgba(37,45,244,.12)] relative before:[content:''] before:absolute before:inset-0 before:m-auto before:w-[12px] before:h-[2px] before:bg-blue before:[transition:transform_.25s] after:[content:''] after:absolute after:inset-0 after:m-auto after:w-[12px] after:h-[2px] after:bg-blue after:[transition:transform_.25s] after:[transform:rotate(90deg)] [.faq-item[open]_&]:after:[transform:rotate(0deg)]" aria-hidden="true" />
                </summary>
                <div className="faq-answer pt-0 px-[24px] pb-[22px] text-muted max-640:pt-0 max-640:px-[18px] max-640:pb-[18px]">
                  <p className="m-0">{t("theBestTranslationOfficeFor")}</p>
                </div>
              </details>
              <details className="faq-item reveal bg-white border border-solid border-line rounded-card open:[box-shadow:var(--shadow-card)] open:border-transparent">
                <summary className="[list-style:none] cursor-pointer py-[20px] px-[24px] flex items-center justify-between gap-[16px] font-bold text-navy text-[18px] [&::-webkit-details-marker]:hidden max-640:py-[16px] max-640:px-[18px] max-640:text-[16.5px]">
                  <span>{t("whatMakesJrcATrusted")}</span>
                  <span className="faq-icon flex-[0_0_auto] w-[28px] h-[28px] rounded-[50%] bg-[color:rgba(37,45,244,.12)] relative before:[content:''] before:absolute before:inset-0 before:m-auto before:w-[12px] before:h-[2px] before:bg-blue before:[transition:transform_.25s] after:[content:''] after:absolute after:inset-0 after:m-auto after:w-[12px] after:h-[2px] after:bg-blue after:[transition:transform_.25s] after:[transform:rotate(90deg)] [.faq-item[open]_&]:after:[transform:rotate(0deg)]" aria-hidden="true" />
                </summary>
                <div className="faq-answer pt-0 px-[24px] pb-[22px] text-muted max-640:pt-0 max-640:px-[18px] max-640:pb-[18px]">
                  <p className="m-0">{t("jordanRiverCenterForCertified")}</p>
                </div>
              </details>
              <details className="faq-item reveal bg-white border border-solid border-line rounded-card">
                <summary className="[list-style:none] cursor-pointer py-[20px] px-[24px] flex items-center justify-between gap-[16px] font-bold text-navy text-[18px] [&::-webkit-details-marker]:hidden max-640:py-[16px] max-640:px-[18px] max-640:text-[16.5px]">
                  <span>{t("whichLanguagesDoYouTranslate")}</span>
                  <span className="faq-icon flex-[0_0_auto] w-[28px] h-[28px] rounded-[50%] bg-[color:rgba(37,45,244,.12)] relative before:[content:''] before:absolute before:inset-0 before:m-auto before:w-[12px] before:h-[2px] before:bg-blue before:[transition:transform_.25s] after:[content:''] after:absolute after:inset-0 after:m-auto after:w-[12px] after:h-[2px] after:bg-blue after:[transition:transform_.25s] after:[transform:rotate(90deg)]" aria-hidden="true" />
                </summary>
                <div className="faq-answer pt-0 px-[24px] pb-[22px] text-muted max-640:pt-0 max-640:px-[18px] max-640:pb-[18px]">
                  <p className="m-0">{t("arabicEnglishArabicSpanishArabic")}</p>
                </div>
              </details>
              <details className="faq-item reveal bg-white border border-solid border-line rounded-card open:[box-shadow:var(--shadow-card)] open:border-transparent">
                <summary className="[list-style:none] cursor-pointer py-[20px] px-[24px] flex items-center justify-between gap-[16px] font-bold text-navy text-[18px] [&::-webkit-details-marker]:hidden max-640:py-[16px] max-640:px-[18px] max-640:text-[16.5px]">
                  <span>{t("doYouTranslateMilitaryDocuments")}</span>
                  <span className="faq-icon flex-[0_0_auto] w-[28px] h-[28px] rounded-[50%] bg-[color:rgba(37,45,244,.12)] relative before:[content:''] before:absolute before:inset-0 before:m-auto before:w-[12px] before:h-[2px] before:bg-blue before:[transition:transform_.25s] after:[content:''] after:absolute after:inset-0 after:m-auto after:w-[12px] after:h-[2px] after:bg-blue after:[transition:transform_.25s] after:[transform:rotate(90deg)] [.faq-item[open]_&]:after:[transform:rotate(0deg)]" aria-hidden="true" />
                </summary>
                <div className="faq-answer pt-0 px-[24px] pb-[22px] text-muted max-640:pt-0 max-640:px-[18px] max-640:pb-[18px]">
                  <p className="m-0">{t("yesWeTranslateMilitaryManuals")}</p>
                </div>
              </details>
              <details className="faq-item reveal bg-white border border-solid border-line rounded-card">
                <summary className="[list-style:none] cursor-pointer py-[20px] px-[24px] flex items-center justify-between gap-[16px] font-bold text-navy text-[18px] [&::-webkit-details-marker]:hidden max-640:py-[16px] max-640:px-[18px] max-640:text-[16.5px]">
                  <span>{t("whatAreTranslationPricesIn")}</span>
                  <span className="faq-icon flex-[0_0_auto] w-[28px] h-[28px] rounded-[50%] bg-[color:rgba(37,45,244,.12)] relative before:[content:''] before:absolute before:inset-0 before:m-auto before:w-[12px] before:h-[2px] before:bg-blue before:[transition:transform_.25s] after:[content:''] after:absolute after:inset-0 after:m-auto after:w-[12px] after:h-[2px] after:bg-blue after:[transition:transform_.25s] after:[transform:rotate(90deg)]" aria-hidden="true" />
                </summary>
                <div className="faq-answer pt-0 px-[24px] pb-[22px] text-muted max-640:pt-0 max-640:px-[18px] max-640:pb-[18px]">
                  <p className="m-0">{t("translationPricesInJordanVary")}</p>
                </div>
              </details>
              <details className="faq-item reveal bg-white border border-solid border-line rounded-card open:[box-shadow:var(--shadow-card)] open:border-transparent">
                <summary className="[list-style:none] cursor-pointer py-[20px] px-[24px] flex items-center justify-between gap-[16px] font-bold text-navy text-[18px] [&::-webkit-details-marker]:hidden max-640:py-[16px] max-640:px-[18px] max-640:text-[16.5px]">
                  <span>{t("howLongDoesATranslation")}</span>
                  <span className="faq-icon flex-[0_0_auto] w-[28px] h-[28px] rounded-[50%] bg-[color:rgba(37,45,244,.12)] relative before:[content:''] before:absolute before:inset-0 before:m-auto before:w-[12px] before:h-[2px] before:bg-blue before:[transition:transform_.25s] after:[content:''] after:absolute after:inset-0 after:m-auto after:w-[12px] after:h-[2px] after:bg-blue after:[transition:transform_.25s] after:[transform:rotate(90deg)] [.faq-item[open]_&]:after:[transform:rotate(0deg)]" aria-hidden="true" />
                </summary>
                <div className="faq-answer pt-0 px-[24px] pb-[22px] text-muted max-640:pt-0 max-640:px-[18px] max-640:pb-[18px]">
                  <p className="m-0">{t("itDependsOnTheNumber")}</p>
                </div>
              </details>
              <details className="faq-item reveal bg-white border border-solid border-line rounded-card">
                <summary className="[list-style:none] cursor-pointer py-[20px] px-[24px] flex items-center justify-between gap-[16px] font-bold text-navy text-[18px] [&::-webkit-details-marker]:hidden max-640:py-[16px] max-640:px-[18px] max-640:text-[16.5px]">
                  <span>{t("whatIsACertifiedTranslation")}</span>
                  <span className="faq-icon flex-[0_0_auto] w-[28px] h-[28px] rounded-[50%] bg-[color:rgba(37,45,244,.12)] relative before:[content:''] before:absolute before:inset-0 before:m-auto before:w-[12px] before:h-[2px] before:bg-blue before:[transition:transform_.25s] after:[content:''] after:absolute after:inset-0 after:m-auto after:w-[12px] after:h-[2px] after:bg-blue after:[transition:transform_.25s] after:[transform:rotate(90deg)]" aria-hidden="true" />
                </summary>
                <div className="faq-answer pt-0 px-[24px] pb-[22px] text-muted max-640:pt-0 max-640:px-[18px] max-640:pb-[18px]">
                  <p className="m-0">{t("aCertifiedTranslationIsAn")}</p>
                </div>
              </details>
              <details className="faq-item reveal bg-white border border-solid border-line rounded-card open:[box-shadow:var(--shadow-card)] open:border-transparent">
                <summary className="[list-style:none] cursor-pointer py-[20px] px-[24px] flex items-center justify-between gap-[16px] font-bold text-navy text-[18px] [&::-webkit-details-marker]:hidden max-640:py-[16px] max-640:px-[18px] max-640:text-[16.5px]">
                  <span>{t("areYourTranslationsAcceptedBy")}</span>
                  <span className="faq-icon flex-[0_0_auto] w-[28px] h-[28px] rounded-[50%] bg-[color:rgba(37,45,244,.12)] relative before:[content:''] before:absolute before:inset-0 before:m-auto before:w-[12px] before:h-[2px] before:bg-blue before:[transition:transform_.25s] after:[content:''] after:absolute after:inset-0 after:m-auto after:w-[12px] after:h-[2px] after:bg-blue after:[transition:transform_.25s] after:[transform:rotate(90deg)] [.faq-item[open]_&]:after:[transform:rotate(0deg)]" aria-hidden="true" />
                </summary>
                <div className="faq-answer pt-0 px-[24px] pb-[22px] text-muted max-640:pt-0 max-640:px-[18px] max-640:pb-[18px]">
                  <p className="m-0">{t("weProvideCertifiedLegalTranslation")}</p>
                </div>
              </details>
              <details className="faq-item reveal bg-white border border-solid border-line rounded-card">
                <summary className="[list-style:none] cursor-pointer py-[20px] px-[24px] flex items-center justify-between gap-[16px] font-bold text-navy text-[18px] [&::-webkit-details-marker]:hidden max-640:py-[16px] max-640:px-[18px] max-640:text-[16.5px]">
                  <span>{t("doYouProvideTranslationAnd")}</span>
                  <span className="faq-icon flex-[0_0_auto] w-[28px] h-[28px] rounded-[50%] bg-[color:rgba(37,45,244,.12)] relative before:[content:''] before:absolute before:inset-0 before:m-auto before:w-[12px] before:h-[2px] before:bg-blue before:[transition:transform_.25s] after:[content:''] after:absolute after:inset-0 after:m-auto after:w-[12px] after:h-[2px] after:bg-blue after:[transition:transform_.25s] after:[transform:rotate(90deg)]" aria-hidden="true" />
                </summary>
                <div className="faq-answer pt-0 px-[24px] pb-[22px] text-muted max-640:pt-0 max-640:px-[18px] max-640:pb-[18px]">
                  <p className="m-0">{t("yesWeProvideNotarizedTranslation")}</p>
                </div>
              </details>
              <details className="faq-item reveal bg-white border border-solid border-line rounded-card open:[box-shadow:var(--shadow-card)] open:border-transparent">
                <summary className="[list-style:none] cursor-pointer py-[20px] px-[24px] flex items-center justify-between gap-[16px] font-bold text-navy text-[18px] [&::-webkit-details-marker]:hidden max-640:py-[16px] max-640:px-[18px] max-640:text-[16.5px]">
                  <span>{t("canYouHelpWithVisa")}</span>
                  <span className="faq-icon flex-[0_0_auto] w-[28px] h-[28px] rounded-[50%] bg-[color:rgba(37,45,244,.12)] relative before:[content:''] before:absolute before:inset-0 before:m-auto before:w-[12px] before:h-[2px] before:bg-blue before:[transition:transform_.25s] after:[content:''] after:absolute after:inset-0 after:m-auto after:w-[12px] after:h-[2px] after:bg-blue after:[transition:transform_.25s] after:[transform:rotate(90deg)] [.faq-item[open]_&]:after:[transform:rotate(0deg)]" aria-hidden="true" />
                </summary>
                <div className="faq-answer pt-0 px-[24px] pb-[22px] text-muted max-640:pt-0 max-640:px-[18px] max-640:pb-[18px]">
                  <p className="m-0">{t("yesWeTranslateAndPrepare")}</p>
                </div>
              </details>
              <details className="faq-item reveal bg-white border border-solid border-line rounded-card">
                <summary className="[list-style:none] cursor-pointer py-[20px] px-[24px] flex items-center justify-between gap-[16px] font-bold text-navy text-[18px] [&::-webkit-details-marker]:hidden max-640:py-[16px] max-640:px-[18px] max-640:text-[16.5px]">
                  <span>{t("canYouCompleteGovernmentTransactions")}</span>
                  <span className="faq-icon flex-[0_0_auto] w-[28px] h-[28px] rounded-[50%] bg-[color:rgba(37,45,244,.12)] relative before:[content:''] before:absolute before:inset-0 before:m-auto before:w-[12px] before:h-[2px] before:bg-blue before:[transition:transform_.25s] after:[content:''] after:absolute after:inset-0 after:m-auto after:w-[12px] after:h-[2px] after:bg-blue after:[transition:transform_.25s] after:[transform:rotate(90deg)]" aria-hidden="true" />
                </summary>
                <div className="faq-answer pt-0 px-[24px] pb-[22px] text-muted max-640:pt-0 max-640:px-[18px] max-640:pb-[18px]">
                  <p className="m-0">{t("yesOurElectronicServicesInclude")}</p>
                </div>
              </details>
              <details className="faq-item reveal bg-white border border-solid border-line rounded-card open:[box-shadow:var(--shadow-card)] open:border-transparent">
                <summary className="[list-style:none] cursor-pointer py-[20px] px-[24px] flex items-center justify-between gap-[16px] font-bold text-navy text-[18px] [&::-webkit-details-marker]:hidden max-640:py-[16px] max-640:px-[18px] max-640:text-[16.5px]">
                  <span>{t("howDoISendMy")}</span>
                  <span className="faq-icon flex-[0_0_auto] w-[28px] h-[28px] rounded-[50%] bg-[color:rgba(37,45,244,.12)] relative before:[content:''] before:absolute before:inset-0 before:m-auto before:w-[12px] before:h-[2px] before:bg-blue before:[transition:transform_.25s] after:[content:''] after:absolute after:inset-0 after:m-auto after:w-[12px] after:h-[2px] after:bg-blue after:[transition:transform_.25s] after:[transform:rotate(90deg)] [.faq-item[open]_&]:after:[transform:rotate(0deg)]" aria-hidden="true" />
                </summary>
                <div className="faq-answer pt-0 px-[24px] pb-[22px] text-muted max-640:pt-0 max-640:px-[18px] max-640:pb-[18px]">
                  <p className="m-0">{t.rich("sendAClearCopyOf", {
                    span: (chunks) => <span dir="ltr">{chunks}</span>,
                  })}</p>
                </div>
              </details>
              <details className="faq-item reveal bg-white border border-solid border-line rounded-card">
                <summary className="[list-style:none] cursor-pointer py-[20px] px-[24px] flex items-center justify-between gap-[16px] font-bold text-navy text-[18px] [&::-webkit-details-marker]:hidden max-640:py-[16px] max-640:px-[18px] max-640:text-[16.5px]">
                  <span>{t("whatDistinguishesJordanRiverCenter")}</span>
                  <span className="faq-icon flex-[0_0_auto] w-[28px] h-[28px] rounded-[50%] bg-[color:rgba(37,45,244,.12)] relative before:[content:''] before:absolute before:inset-0 before:m-auto before:w-[12px] before:h-[2px] before:bg-blue before:[transition:transform_.25s] after:[content:''] after:absolute after:inset-0 after:m-auto after:w-[12px] after:h-[2px] after:bg-blue after:[transition:transform_.25s] after:[transform:rotate(90deg)]" aria-hidden="true" />
                </summary>
                <div className="faq-answer pt-0 px-[24px] pb-[22px] text-muted max-640:pt-0 max-640:px-[18px] max-640:pb-[18px]">
                  <p className="m-0">{t("jrcStandsOutForIts")}</p>
                </div>
              </details>
              <details className="faq-item reveal bg-white border border-solid border-line rounded-card open:[box-shadow:var(--shadow-card)] open:border-transparent">
                <summary className="[list-style:none] cursor-pointer py-[20px] px-[24px] flex items-center justify-between gap-[16px] font-bold text-navy text-[18px] [&::-webkit-details-marker]:hidden max-640:py-[16px] max-640:px-[18px] max-640:text-[16.5px]">
                  <span>{t("whatServicesDoesJordanRiver")}</span>
                  <span className="faq-icon flex-[0_0_auto] w-[28px] h-[28px] rounded-[50%] bg-[color:rgba(37,45,244,.12)] relative before:[content:''] before:absolute before:inset-0 before:m-auto before:w-[12px] before:h-[2px] before:bg-blue before:[transition:transform_.25s] after:[content:''] after:absolute after:inset-0 after:m-auto after:w-[12px] after:h-[2px] after:bg-blue after:[transition:transform_.25s] after:[transform:rotate(90deg)] [.faq-item[open]_&]:after:[transform:rotate(0deg)]" aria-hidden="true" />
                </summary>
                <div className="faq-answer pt-0 px-[24px] pb-[22px] text-muted max-640:pt-0 max-640:px-[18px] max-640:pb-[18px]">
                  <p className="m-0">{t("weProvideCertifiedAndLegal")}</p>
                </div>
              </details>
              <details className="faq-item reveal bg-white border border-solid border-line rounded-card">
                <summary className="[list-style:none] cursor-pointer py-[20px] px-[24px] flex items-center justify-between gap-[16px] font-bold text-navy text-[18px] [&::-webkit-details-marker]:hidden max-640:py-[16px] max-640:px-[18px] max-640:text-[16.5px]">
                  <span>{t("doYouProvideTranslationOf")}</span>
                  <span className="faq-icon flex-[0_0_auto] w-[28px] h-[28px] rounded-[50%] bg-[color:rgba(37,45,244,.12)] relative before:[content:''] before:absolute before:inset-0 before:m-auto before:w-[12px] before:h-[2px] before:bg-blue before:[transition:transform_.25s] after:[content:''] after:absolute after:inset-0 after:m-auto after:w-[12px] after:h-[2px] after:bg-blue after:[transition:transform_.25s] after:[transform:rotate(90deg)]" aria-hidden="true" />
                </summary>
                <div className="faq-answer pt-0 px-[24px] pb-[22px] text-muted max-640:pt-0 max-640:px-[18px] max-640:pb-[18px]">
                  <p className="m-0">{t("yesWeTranslateAWide")}</p>
                </div>
              </details>
              <details className="faq-item reveal bg-white border border-solid border-line rounded-card open:[box-shadow:var(--shadow-card)] open:border-transparent">
                <summary className="[list-style:none] cursor-pointer py-[20px] px-[24px] flex items-center justify-between gap-[16px] font-bold text-navy text-[18px] [&::-webkit-details-marker]:hidden max-640:py-[16px] max-640:px-[18px] max-640:text-[16.5px]">
                  <span>{t("doYouProvideMilitarySecurity")}</span>
                  <span className="faq-icon flex-[0_0_auto] w-[28px] h-[28px] rounded-[50%] bg-[color:rgba(37,45,244,.12)] relative before:[content:''] before:absolute before:inset-0 before:m-auto before:w-[12px] before:h-[2px] before:bg-blue before:[transition:transform_.25s] after:[content:''] after:absolute after:inset-0 after:m-auto after:w-[12px] after:h-[2px] after:bg-blue after:[transition:transform_.25s] after:[transform:rotate(90deg)] [.faq-item[open]_&]:after:[transform:rotate(0deg)]" aria-hidden="true" />
                </summary>
                <div className="faq-answer pt-0 px-[24px] pb-[22px] text-muted max-640:pt-0 max-640:px-[18px] max-640:pb-[18px]">
                  <p className="m-0">{t("yesWeProvideMilitaryConsecutive")}</p>
                </div>
              </details>
              <details className="faq-item reveal bg-white border border-solid border-line rounded-card">
                <summary className="[list-style:none] cursor-pointer py-[20px] px-[24px] flex items-center justify-between gap-[16px] font-bold text-navy text-[18px] [&::-webkit-details-marker]:hidden max-640:py-[16px] max-640:px-[18px] max-640:text-[16.5px]">
                  <span>{t("whereIsJordanRiverCenter")}</span>
                  <span className="faq-icon flex-[0_0_auto] w-[28px] h-[28px] rounded-[50%] bg-[color:rgba(37,45,244,.12)] relative before:[content:''] before:absolute before:inset-0 before:m-auto before:w-[12px] before:h-[2px] before:bg-blue before:[transition:transform_.25s] after:[content:''] after:absolute after:inset-0 after:m-auto after:w-[12px] after:h-[2px] after:bg-blue after:[transition:transform_.25s] after:[transform:rotate(90deg)]" aria-hidden="true" />
                </summary>
                <div className="faq-answer pt-0 px-[24px] pb-[22px] text-muted max-640:pt-0 max-640:px-[18px] max-640:pb-[18px]">
                  <p className="m-0">{t("theCenterIsLocatedIn")}</p>
                </div>
              </details>
            </div>
          </div>
        </section>
        <section className="section soft py-[96px] px-0 bg-white border-t [border-top-style:solid] border-t-line max-640:py-[70px] max-640:px-0">
          <div className="container w-[min(1200px,100%_-_32px)] mx-auto">
            <div className="cta-band reveal [background:linear-gradient(120deg,var(--blue)_0%,var(--blue)_100%)] text-white rounded-[20px] p-[54px] flex items-center justify-between gap-[30px] flex-wrap relative overflow-clip before:[content:''] before:absolute before:w-[360px] before:h-[360px] before:rounded-[50%] before:border-[50px] before:border-solid before:border-[color:rgba(255,255,255,.07)] before:end-[-100px] before:top-[-140px] max-640:py-[28px] max-640:px-[22px]">
              <div>
                <h2 className="text-white text-[length:clamp(24px,3.4vw,34px)] mb-[8px] ar:leading-[1.45] ar:font-extrabold">
                  <span>{t("stillHaveAQuestion")}</span>
                </h2>
                <p className="text-[#e8f6fd]">
                  <span>{t("messageUsOnWhatsappAnd")}</span>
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
