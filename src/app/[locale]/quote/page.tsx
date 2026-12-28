import { PageHero } from "@/components/blocks";
import { EnquiryForm } from "@/components/EnquiryForm";
import { divisions } from "@/content/services";
import { dictionaries, type Locale } from "@/content/ui";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/quote">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale].quote;
  return pageMeta(locale, "/quote", t.metaTitle, t.metaDesc);
}

export default async function Page({ params, searchParams }: PageProps<"/[locale]/quote">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale].quote;
  const { service } = await searchParams;
  const item = divisions.flatMap((d) => d.items).find((i) => i[0] === service);
  return (
    <>
      <PageHero title={t.title} lead={t.lead} />
      <section className="section wrap max-w-3xl"><EnquiryForm locale={locale} kind="quote" service={item?.[1]} /></section>
    </>
  );
}
