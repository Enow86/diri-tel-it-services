import Link from "next/link";
import { CtaBand, PageHero } from "@/components/blocks";
import { articles } from "@/content/articles";
import { dictionaries, type Locale } from "@/content/ui";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/insights">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale].insights;
  return pageMeta(locale, "/insights", t.metaTitle, t.metaDesc);
}

export default async function Page({ params }: PageProps<"/[locale]/insights">) {
  const locale = (await params).locale as Locale;
  const d = dictionaries[locale];
  return (
    <>
      <PageHero title={d.insights.title} lead={d.insights.lead} />
      <ul className="section wrap grid gap-5 md:grid-cols-3">
        {articles.map((a) => (
          <li key={a.slug} className="border border-slate-200 p-6">
            <p className="text-sm font-semibold text-blue">{a[locale].topic}</p>
            <h2 className="mt-2 text-xl font-bold">{a[locale].title}</h2>
            <p className="my-3 text-steel">{a[locale].summary}</p>
            <Link className="link" href={`/${locale}/insights/${a.slug}`}>{d.cta.read}<span className="sr-only">: {a[locale].title}</span></Link>
          </li>
        ))}
      </ul>
      <CtaBand locale={locale} />
    </>
  );
}
