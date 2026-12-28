import { PageHero } from "@/components/blocks";
import { dictionaries, type Locale } from "@/content/ui";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale].privacy;
  return pageMeta(locale, "/privacy", t.metaTitle, t.metaDesc);
}

export default async function Page({ params }: PageProps<"/[locale]/privacy">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale].privacy;
  return (
    <>
      <PageHero title={t.title} lead={t.metaDesc} />
      <div className="section wrap max-w-3xl space-y-7">
        {t.sections.map(([h, p]) => <section key={h}><h2 className="mb-2 text-xl font-bold">{h}</h2><p>{p}</p></section>)}
      </div>
    </>
  );
}
