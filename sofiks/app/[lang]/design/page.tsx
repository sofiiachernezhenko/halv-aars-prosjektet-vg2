import { notFound } from "next/dist/client/components/navigation";
import { getDictionary, hasLocale } from "../dictionary";
import { DesignPage } from "@/components/DesignPage";

export default async function HomePage(
  props: PageProps<"/[lang]/programming">,
) {
  const { lang } = await props.params;

  if (!hasLocale(lang)) {
    notFound();
  }

  const prop = await getDictionary(lang);

  return <DesignPage lang={lang} prop={prop} />;
}
