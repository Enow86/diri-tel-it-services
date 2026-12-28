import { dictionaries, type Locale } from "@/content/ui";
import { contact } from "@/lib/site";

export function WhatsApp({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].common;
  const cls = "fixed bottom-20 right-4 z-10 rounded-full px-5 py-3 text-sm font-semibold shadow-lg";
  // No floating button until a number is set, so nothing covers the page for no purpose.
  if (!contact.whatsapp) return null;
  return <a className={`${cls} bg-[#0f6b3c] text-white`} href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a>;
}
