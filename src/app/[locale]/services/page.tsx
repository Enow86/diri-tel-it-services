import Link from "next/link";
import { CtaBand, PageHero } from "@/components/blocks";
import { divisions } from "@/content/services";
import { dictionaries, type Locale } from "@/content/ui";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/services">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale].services;
  return pageMeta(locale, "/services", t.metaTitle, t.metaDesc);
}

export default async function Page({ params }: PageProps<"/[locale]/services">) {
  const locale = (await params).locale as Locale;
  const d = dictionaries[locale];
  return (
    <>
      <PageHero title={d.services.title} lead={d.services.lead} />
      {divisions.map((div, n) => (
        <section key={div.slug} className={`section ${n % 2 ? "bg-mist" : ""}`}>
          <div className="wrap">
            <h2 className="text-3xl font-bold">{div[locale].title}</h2>
            <p className="mt-3 max-w-3xl text-lg text-steel">{div[locale].summary}</p>
            <ul className="my-6 grid gap-x-8 sm:grid-cols-2">
              {div.items.map((i) => <li key={i[0]} className="border-b border-slate-200 py-2"><Link className="hover:text-blue" href={`/${locale}/services/${div.slug}#${i[0]}`}>{locale === "fr" ? i[3] : i[1]}</Link></li>)}
            </ul>
            <Link className="btn btn-outline" href={`/${locale}/services/${div.slug}`}>{d.cta.details}<span className="sr-only">: {div[locale].title}</span></Link>
          </div>
        </section>
      ))}
      <CtaBand locale={locale} />
    </>
  );
}
