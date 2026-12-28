"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { dictionaries, isLocale } from "@/content/ui";

export default function NotFound() {
  const { locale } = useParams<{ locale: string }>();
  const l = isLocale(locale) ? locale : "en";
  const t = dictionaries[l];
  return (
    <div className="section wrap">
      <h1 className="text-4xl font-bold">{t.notFound.title}</h1>
      <p className="my-4">{t.notFound.text}</p>
      <Link className="btn btn-primary" href={`/${l}`}>{t.common.home}</Link>
    </div>
  );
}
