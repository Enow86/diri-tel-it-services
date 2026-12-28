import Link from "next/link";
import { Cards, CtaBand, PageHero } from "@/components/blocks";
import { divisions } from "@/content/services";
import { dictionaries, type Locale } from "@/content/ui";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale].home;
  return pageMeta(locale, "", t.metaTitle, t.metaDesc);
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale];
  return (
    <>
      <PageHero title={t.home.title} lead={t.home.lead}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link className="btn btn-amber" href={`/${locale}/quote`}>{t.cta.quote}</Link>
          <Link className="btn btn-light" href={`/${locale}/services`}>{t.cta.explore}</Link>
        </div>
      </PageHero>
      <section className="section wrap">
        <h2 className="mb-8 text-3xl font-bold">{t.home.servicesTitle}</h2>
        <ul className="grid gap-5 md:grid-cols-2">
          {divisions.map((d) => (
            <li key={d.slug} className="border border-slate-200 p-7">
              <h3 className="text-xl font-bold">{d[locale].title}</h3>
              <p className="my-3 text-steel">{d[locale].summary}</p>
              <Link className="link" href={`/${locale}/services/${d.slug}`}>{t.cta.details}<span className="sr-only">: {d[locale].title}</span></Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="section bg-mist">
        <div className="wrap"><h2 className="mb-8 text-3xl font-bold">{t.home.whyTitle}</h2><Cards items={t.home.why} cols="lg:grid-cols-4" /></div>
      </section>
      <section className="section wrap grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="mb-6 text-3xl font-bold">{t.home.industriesTitle}</h2>
          <ul>{t.industries.list.map(([name]) => <li key={name} className="border-b border-slate-200 py-3 font-semibold">{name}</li>)}</ul>
          <p className="mt-5"><Link className="link" href={`/${locale}/industries`}>{t.nav.industries}</Link></p>
        </div>
        <div>
          <h2 className="mb-6 text-3xl font-bold">{t.home.capabilitiesTitle}</h2>
          <ul>{t.home.capabilities.map((c) => <li key={c} className="border-b border-slate-200 py-3 font-semibold">{c}</li>)}</ul>
          <p className="mt-5"><Link className="link" href={`/${locale}/projects`}>{t.nav.projects}</Link></p>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
