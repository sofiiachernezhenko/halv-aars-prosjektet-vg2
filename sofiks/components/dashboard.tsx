import Link from "next/dist/client/link";

type DashboardProps = {
  lang: string;
  prop: {
    dashboard: {
      title: string;
      subtitle: string;
      courses: string;
      continue: string;
      programming: string;
      design: string;
      hardware: string;
      hardwareDescription: string;
      designDescription: string;
      assignments: string;
      assignmentsDescription: string;
    };
  };
};

export function Dashboard({ lang, prop }: DashboardProps) {
  const t = prop.dashboard;

  const subjects = [
    {
      title: t.programming,
      img: "/lucide-bug-play.svg",
      description: "HTML, CSS, JavaScript, Git",
      continue: `/${lang}/programming`,
    },
    {
      title: t.design,
      img: "/lucide-brush.svg",
      description: t.designDescription,
      continue: `/${lang}/design`,
    },
    {
      title: t.hardware,
      img: "/lucide-cpu.svg",
      description: t.hardwareDescription,
      continue: `/${lang}/hardware`,
    },
  ];

  return (
    <main className="min-h-screen bg-[#F8F5FF] p-6 text-[#311F4F] md:p-10">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10">
          <h1 className="mb-3 text-3xl font-bold md:text-4xl">{t.title}</h1>

          <p className="text-[#756987]">{t.subtitle}</p>
        </header>

        <section>
          <h2 className="mb-5 text-xl font-semibold">{t.courses}</h2>

          <div className="grid gap-5 md:grid-cols-3">
            {subjects.map((subject) => (
              <article
                key={subject.title}
                className="rounded-2xl border border-[#E8DDF8] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEE4FF] text-xl text-[#411981]">
                  <img
                    src={subject.img}
                    alt={subject.title}
                    className="h-1/2 w-1/2 object-contain"
                  />
                </div>

                <h3 className="mb-2 text-lg font-semibold">{subject.title}</h3>

                <p className="mb-5 text-sm text-[#756987]">
                  {subject.description}
                </p>

                <Link href={subject.continue}>
                  <button className="rounded-lg bg-[#411981] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#311F4F]">
                    {t.continue}
                  </button>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl bg-[#411981] p-6 text-white md:p-8">
          <h2 className="mb-2 text-xl font-semibold">{t.assignments}</h2>
          <p className="text-sm text-purple-100">{t.assignmentsDescription}</p>
        </section>
      </div>
    </main>
  );
}
