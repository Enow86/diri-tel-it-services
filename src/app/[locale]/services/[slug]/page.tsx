import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, JsonLd, PageHero } from "@/components/blocks";
import { divisions } from "@/content/services";
import { dictionaries, type Locale } from "@/content/ui";
import { pageMeta, siteName, siteUrl } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => divisions.map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: PageProps<"/[locale]/services/[slug]">) {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  const div = divisions.find((d) => d.slug === slug);
  if (!div) return {};
  return pageMeta(locale, `/services/${slug}`, `${div[locale].title} ${locale === "fr" ? "au" : "in"} ${locale === "fr" ? "Cameroun" : "Cameroon"}`, div[locale].summary);
}

export default async function Page({ params }: PageProps<"/[locale]/services/[slug]">) {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  const div = divisions.find((d) => d.slug === slug);
  if (!div) notFound();
  const t = dictionaries[locale];
  return (
    <>
      <PageHero title={div[locale].title} lead={div[locale].summary} />
      <section className="section wrap">
        <h2 className="mb-5 text-2xl font-bold">{t.services.benefits}</h2>
        <ul className="grid gap-4 md:grid-cols-3">{div[locale].benefits.map((b) => <li key={b} className="bg-mist p-5 font-semibold">{b}</li>)}</ul>
      </section>
      <section className="wrap pb-16">
        <h2 className="mb-5 text-2xl font-bold">{t.services.list}</h2>
        <ul className="grid gap-5 md:grid-cols-2">
          {div.items.map((i) => {
            const name = locale === "fr" ? i[3] : i[1];
            return (
              <li key={i[0]} id={i[0]} className="border border-slate-200 p-6">
                <h3 className="text-lg font-bold">{name}</h3>
                <p className="my-3 text-steel">{locale === "fr" ? i[4] : i[2]}</p>
                <Link className="link" href={`/${locale}/quote?service=${i[0]}`}>{t.services.quoteFor}<span className="sr-only">: {name}</span></Link>
              </li>
            );
          })}
        </ul>
      </section>
      <CtaBand locale={locale} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: div[locale].title, description: div[locale].summary, areaServed: "Cameroon", provider: { "@type": "Organization", name: siteName, url: siteUrl } }} />
    </>
  );
}
