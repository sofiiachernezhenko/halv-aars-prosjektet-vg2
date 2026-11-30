import { notFound } from "next/dist/client/components/navigation";
import { getDictionary, hasLocale } from "../dictionary";
import { ProgrammingPage } from "@/components/ProgrammingPage";

export default async function HomePage(
  props: PageProps<"/[lang]/programming">,
) {
  const { lang } = await props.params;

  if (!hasLocale(lang)) {
    notFound();
  }

  const prop = await getDictionary(lang);

  return <ProgrammingPage lang={lang} prop={prop} />;
}
