import { Cards, CtaBand, PageHero } from "@/components/blocks";
import { dictionaries, type Locale } from "@/content/ui";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale].about;
  return pageMeta(locale, "/about", t.metaTitle, t.metaDesc);
}

export default async function Page({ params }: PageProps<"/[locale]/about">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale].about;
  return (
    <>
      <PageHero title={t.title} lead={t.lead} />
      <section className="section wrap"><Cards cols="lg:grid-cols-2" items={[[t.visionTitle, t.vision], [t.missionTitle, t.mission]]} /></section>
      <section className="section bg-mist"><div className="wrap"><h2 className="mb-8 text-3xl font-bold">{t.valuesTitle}</h2><Cards items={t.values} /></div></section>
      <section className="section wrap"><h2 className="mb-8 text-3xl font-bold">{t.approachTitle}</h2><Cards items={t.approach} cols="lg:grid-cols-4" /></section>
      <section className="section wrap pt-0"><h2 className="mb-4 text-3xl font-bold">{t.expertiseTitle}</h2><p className="max-w-3xl text-lg text-steel">{t.expertise}</p></section>
      <CtaBand locale={locale} />
    </>
  );
}
