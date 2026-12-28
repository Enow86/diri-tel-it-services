import { Cards, CtaBand, PageHero } from "@/components/blocks";
import { dictionaries, type Locale } from "@/content/ui";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/industries">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale].industries;
  return pageMeta(locale, "/industries", t.metaTitle, t.metaDesc);
}

export default async function Page({ params }: PageProps<"/[locale]/industries">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale].industries;
  return (
    <>
      <PageHero title={t.title} lead={t.lead} />
      <section className="section wrap"><h2 className="sr-only">{t.title}</h2><Cards items={t.list} /></section>
      <CtaBand locale={locale} />
    </>
  );
}
