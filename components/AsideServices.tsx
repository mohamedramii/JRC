import { getTranslations } from "next-intl/server";
import Link from "next/link";
import type { Lang } from "@/lib/site";

export default async function AsideServices({ lang }: { lang: Lang }) {
  const t = await getTranslations({ locale: lang, namespace: "AsideServices" });
  return (
    <>
      <div className="aside-links bg-white border border-solid border-line rounded-card p-[24px] grid gap-[12px]">
        <h3 className="text-[20px] ar:leading-[1.45]">
          <span>{t("ourServices")}</span>
        </h3>
        <ul className="grid gap-[4px]">
          <li>
            <Link className="flex items-center gap-[10px] py-[10px] px-[12px] rounded-[10px] font-semibold text-navy leading-[1.4] [transition:background_.2s,color_.2s] hover:bg-bg-soft hover:text-brand-red" href={`/${lang}/certified-translation-amman/`}>
              <svg className="icon w-[20px] h-[20px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red">
                <use href="#i-stamp" />
              </svg>
              <span>{t("translation")}</span>
            </Link>
          </li>
          <li>
            <Link className="flex items-center gap-[10px] py-[10px] px-[12px] rounded-[10px] font-semibold text-navy leading-[1.4] [transition:background_.2s,color_.2s] hover:bg-bg-soft hover:text-brand-red" href={`/${lang}/interpretation-services-jordan/`}>
              <svg className="icon w-[20px] h-[20px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red">
                <use href="#i-mic" />
              </svg>
              <span>{t("interpretation")}</span>
            </Link>
          </li>
          <li>
            <Link className="flex items-center gap-[10px] py-[10px] px-[12px] rounded-[10px] font-semibold text-navy leading-[1.4] [transition:background_.2s,color_.2s] hover:bg-bg-soft hover:text-brand-red" href={`/${lang}/military-interpretation-jordan/`}>
              <svg className="icon w-[20px] h-[20px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red">
                <use href="#i-shield" />
              </svg>
              <span>{t("militaryDefenseInterpretation")}</span>
            </Link>
          </li>
          <li>
            <Link className="flex items-center gap-[10px] py-[10px] px-[12px] rounded-[10px] font-semibold text-navy leading-[1.4] [transition:background_.2s,color_.2s] hover:bg-bg-soft hover:text-brand-red" href={`/${lang}/visa-immigration-translation/`}>
              <svg className="icon w-[20px] h-[20px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red">
                <use href="#i-plane" />
              </svg>
              <span>{t("visaImmigrationDocumentsTranslation")}</span>
            </Link>
          </li>
          <li>
            <Link className="flex items-center gap-[10px] py-[10px] px-[12px] rounded-[10px] font-semibold text-navy leading-[1.4] [transition:background_.2s,color_.2s] hover:bg-bg-soft hover:text-brand-red" href={`/${lang}/interpretation-avsec-qhse-training/`}>
              <svg className="icon w-[20px] h-[20px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red">
                <use href="#i-cap" />
              </svg>
              <span>{t("aviationSecurityAvsecQhseTraining")}</span>
            </Link>
          </li>
          <li>
            <Link className="flex items-center gap-[10px] py-[10px] px-[12px] rounded-[10px] font-semibold text-navy leading-[1.4] [transition:background_.2s,color_.2s] hover:bg-bg-soft hover:text-brand-red" href={`/${lang}/electronic-services/`}>
              <svg className="icon w-[20px] h-[20px] flex-[0_0_auto] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] text-brand-red">
                <use href="#i-monitor" />
              </svg>
              <span>{t("electronicServices")}</span>
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}
