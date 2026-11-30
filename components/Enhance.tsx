import { getTranslations } from "next-intl/server";
import EnhanceClient from "./EnhanceClient";

// Reads the few words the browser code needs from the message files, on the server, and hands them over.
export default async function Enhance() {
  const t = await getTranslations("quoteForm");
  return (
    <EnhanceClient
      quote={{ heading: t("heading"), name: t("name"), phone: t("phone"), service: t("service"), languages: t("languages"), details: t("details"), emailSubject: t("emailSubject") }}
    />
  );
}
