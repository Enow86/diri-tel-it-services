import { PageHero } from "@/components/blocks";
import { EnquiryForm } from "@/components/EnquiryForm";
import { dictionaries, type Locale } from "@/content/ui";
import { contact, pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale].contact;
  return pageMeta(locale, "/contact", t.metaTitle, t.metaDesc);
}

export default async function Page({ params }: PageProps<"/[locale]/contact">) {
  const locale = (await params).locale as Locale;
  const d = dictionaries[locale];
  const t = d.contact;
  const na = `[${d.common.placeholder}]`;
  return (
    <>
      <PageHero title={t.title} lead={t.lead} />
      <section className="section wrap grid gap-12 lg:grid-cols-[2fr_1fr]">
        <EnquiryForm locale={locale} kind="contact" />
        <div className="space-y-5">
          <p><strong>{t.email}</strong><br />{contact.email ? <a className="link" href={`mailto:${contact.email}`}>{contact.email}</a> : na}</p>
          <p><strong>{t.phone}</strong><br />{contact.phone ? <a className="link" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a> : na}</p>
          <p><strong>{t.location}</strong><br />{contact.address || na}<br />{d.common.cameroon}</p>
          {contact.map
            ? <iframe title={t.location} src={contact.map} className="h-72 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            : <p className="border-2 border-dashed border-slate-400 p-8 text-center text-steel">{t.map}</p>}
        </div>
      </section>
    </>
  );
}
