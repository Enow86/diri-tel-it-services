import Link from "next/link";
import { dictionaries, type Locale } from "@/content/ui";
import { divisions } from "@/content/services";
import { contact, socials } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const na = t.common.placeholder;
  return (
    <footer className="bg-navy text-white">
      <div className="wrap grid gap-10 py-14 md:grid-cols-3">
        <div className="space-y-4">
          <Logo reversed />
          <p>{t.tagline}</p>
          <p className="text-sm text-slate-300">{t.common.cameroon}</p>
        </div>
        <ul className="space-y-2 text-sm">
          {divisions.map((d) => <li key={d.slug}><Link className="hover:underline" href={`/${locale}/services/${d.slug}`}>{d[locale].title}</Link></li>)}
          <li><Link className="hover:underline" href={`/${locale}/privacy`}>{t.common.privacy}</Link></li>
        </ul>
        <div className="space-y-2 text-sm">
          <p>{t.contact.email}: {contact.email ? <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a> : `[${na}]`}</p>
          <p>{t.contact.phone}: {contact.phone ? <a className="underline" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a> : `[${na}]`}</p>
          <p>WhatsApp: {contact.whatsapp ? <a className="underline" href={`https://wa.me/${contact.whatsapp}`} rel="noopener noreferrer" target="_blank">{t.common.whatsapp}</a> : `[${na}]`}</p>
          <p className="pt-3">{t.common.follow}:{" "}
            {socials.map(([name, url]) => url
              ? <a key={name} className="mr-3 underline" href={url} rel="noopener noreferrer" target="_blank">{name}</a>
              : <span key={name} className="mr-3 text-slate-300">{name} [{na}]</span>)}
          </p>
        </div>
      </div>
      <p className="border-t border-white/20 pt-5 pb-36 text-center text-xs text-slate-300">© {new Date().getFullYear()} DIRI TEL/IT Services. {t.common.rights}</p>
    </footer>
  );
}
