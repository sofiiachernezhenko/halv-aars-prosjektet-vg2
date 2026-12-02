import Link from "next/dist/client/link";

type ProgrammingPageProps = {
  lang: string;
  prop: {
    programming: {
      ptitle: string;
      psubtitle: string;
      pcontinue: string;
      plesson: string[];
      plessonDescription: string[];
      plessonLink: string[];
    };
  };
};

export function ProgrammingPage({ lang, prop }: ProgrammingPageProps) {
  const t = prop.programming;

  return (
    <main className="min-h-screen bg-[#F8F5FF] p-6 text-[#311F4F] md:p-10">
      <h1 className="text-3xl font-bold mb-4">{t.ptitle}</h1>
      <p className="text-lg mb-6">{t.psubtitle}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {t.plesson.map((lesson, index) => (
          <article
            key={index}
            className="rounded-2xl border border-[#E8DDF8] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md flex justify-between items-center"
          >
            <div className="mb-4 flex flex-col gap-1">
              <h2 className="text-xl font-semibold mb-4">{lesson}</h2>
              <p className="text-gray-600">{t.plessonDescription[index]}</p>
            </div>
            <div className="flex justify-end">
              <Link href={t.plessonLink[index]}>
                <button className="rounded-lg bg-[#411981] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#311F4F]">
                  <img
                    src="/lucide-play.svg"
                    alt="Continue"
                    className="h-5 w-5 brightness-0 invert"
                  />
                </button>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
