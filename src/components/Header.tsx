"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { dictionaries, type Locale } from "@/content/ui";
import { Logo } from "./Logo";

export function Header({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const other = locale === "en" ? "fr" : "en";
  const links = (Object.keys(t.nav) as (keyof typeof t.nav)[]).map((key) => ({ href: `/${locale}/${key}`, label: t.nav[key] }));
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-4 py-3">
        <Link href={`/${locale}`} aria-label={`DIRI TEL/IT Services, ${t.common.home}`} onClick={close}><Logo /></Link>
        <button className="border border-navy px-4 py-2 text-sm font-semibold xl:hidden" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {t.common.menu}
        </button>
        <nav id="nav" className={`${open ? "flex" : "hidden"} w-full flex-col gap-1 pt-3 xl:flex xl:w-auto xl:flex-row xl:items-center xl:gap-5 xl:pt-0`}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={close} aria-current={path.startsWith(l.href) ? "page" : undefined}
              className="py-2 text-sm font-semibold hover:text-blue aria-[current=page]:text-blue">{l.label}</Link>
          ))}
          <Link href={path.replace(/^\/(en|fr)/, `/${other}`)} hrefLang={other} lang={other} onClick={close} className="py-2 text-sm underline">{t.common.switchLabel}</Link>
          <Link href={`/${locale}/quote`} onClick={close} className="btn btn-primary text-sm">{t.cta.quote}</Link>
        </nav>
      </div>
    </header>
  );
}
