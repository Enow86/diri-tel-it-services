import { notFound } from "next/navigation";
import { CtaBand, JsonLd, PageHero } from "@/components/blocks";
import { articles } from "@/content/articles";
import type { Locale } from "@/content/ui";
import { pageMeta, siteName } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: PageProps<"/[locale]/insights/[slug]">) {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  const a = articles.find((x) => x.slug === slug);
  return a ? pageMeta(locale, `/insights/${slug}`, a[locale].title, a[locale].summary) : {};
}

export default async function Page({ params }: PageProps<"/[locale]/insights/[slug]">) {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const body = a[locale];
  return (
    <>
      <PageHero title={body.title} lead={body.summary} />
      <article className="section wrap max-w-3xl space-y-7 text-lg">
        {body.sections.map(([h, p]) => <section key={h}><h2 className="mb-2 text-2xl font-bold">{h}</h2><p>{p}</p></section>)}
      </article>
      <CtaBand locale={locale} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: body.title, datePublished: a.date, inLanguage: locale, author: { "@type": "Organization", name: siteName } }} />
    </>
  );
}
