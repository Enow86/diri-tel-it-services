import { CtaBand, PageHero } from "@/components/blocks";
import { dictionaries, type Locale } from "@/content/ui";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/projects">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale].projects;
  return pageMeta(locale, "/projects", t.metaTitle, t.metaDesc);
}

export default async function Page({ params }: PageProps<"/[locale]/projects">) {
  const locale = (await params).locale as Locale;
  const d = dictionaries[locale];
  const t = d.projects;
  return (
    <>
      <PageHero title={t.title} lead={t.lead} />
      <section className="section wrap">
        <h2 className="mb-6 text-3xl font-bold">{d.home.capabilitiesTitle}</h2>
        <ul className="grid gap-4 sm:grid-cols-2">{d.home.capabilities.map((c) => <li key={c} className="bg-mist p-5 font-semibold">{c}</li>)}</ul>
      </section>
      <section className="section wrap pt-0">
        <h2 className="text-3xl font-bold">{t.portfolio}</h2>
        <p className="mb-6 mt-3 text-steel">{t.note}</p>
        <ul className="grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <li key={n} className="border-2 border-dashed border-slate-400 p-6">
              <p className="font-bold">{t.slot} {n}</p>
              <ul className="mt-3 text-steel">{t.fields.map((f) => <li key={f}>{f}: [{d.common.placeholder}]</li>)}</ul>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
