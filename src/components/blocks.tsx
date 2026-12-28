import Link from "next/link";
import { dictionaries, type Locale } from "@/content/ui";

export function Fibres() {
  return (
    <svg className="pointer-events-none absolute bottom-0 right-0 hidden h-full w-1/2 md:block" viewBox="0 0 520 380" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" fill="none" strokeWidth="2">
      {[0, 1, 2, 3].map((i) => <path key={i} className="fibre" d={`M520 ${40 + i * 50}C${330 + i * 40} ${40 + i * 50} ${320 + i * 17} 370 ${80 + i * 75} 380`} stroke={i < 2 ? "#1E6BFF" : "#6FA2FF"} />)}
      <circle cx="398" cy="178" r="6" fill="#F2A900" />
      <circle cx="352" cy="262" r="6" fill="#F2A900" />
    </svg>
  );
}

export function PageHero({ title, lead, children }: { title: string; lead: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <Fibres />
      <div className="wrap relative py-16 md:py-24">
        <h1 className="max-w-3xl text-3xl font-bold sm:text-4xl md:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-200">{lead}</p>
        {children}
      </div>
    </section>
  );
}

export function Cards({ items, cols = "lg:grid-cols-3" }: { items: string[][]; cols?: string }) {
  return (
    <ul className={`grid gap-5 sm:grid-cols-2 ${cols}`}>
      {items.map(([title, text]) => (
        <li key={title} className="border border-slate-200 bg-white p-6">
          <h3 className="text-lg font-bold">{title}</h3>
          <p className="mt-2 text-steel">{text}</p>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <section className="bg-navy text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-6 py-12">
        <div><h2 className="text-2xl font-bold">{t.home.ctaTitle}</h2><p className="mt-2 text-slate-200">{t.home.ctaText}</p></div>
        <div className="flex flex-wrap gap-3">
          <Link className="btn btn-amber" href={`/${locale}/quote`}>{t.cta.discuss}</Link>
          <Link className="btn btn-light" href={`/${locale}/contact`}>{t.cta.experts}</Link>
        </div>
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
