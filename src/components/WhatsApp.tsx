import { dictionaries, type Locale } from "@/content/ui";
import { contact } from "@/lib/site";

export function WhatsApp({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].common;
  const cls = "fixed bottom-20 right-4 z-10 rounded-full px-5 py-3 text-sm font-semibold shadow-lg";
  return contact.whatsapp
    ? <a className={`${cls} bg-[#0f6b3c] text-white`} href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a>
    : <span className={`${cls} border border-dashed border-slate-500 bg-white text-slate-700`}>WhatsApp [{t.placeholder}]</span>;
}
