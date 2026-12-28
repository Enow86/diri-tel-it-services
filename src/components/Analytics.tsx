"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { useEffect, useState } from "react";
import { dictionaries, type Locale } from "@/content/ui";

const id = process.env.NEXT_PUBLIC_GA_ID;

export function Analytics({ locale }: { locale: Locale }) {
  const [choice, setChoice] = useState<string | null>("unknown");
  useEffect(() => {
    try { setChoice(localStorage.getItem("analytics")); } catch { setChoice(null); }
  }, []);
  if (!id) return null;
  const choose = (value: string) => {
    setChoice(value);
    try { localStorage.setItem("analytics", value); } catch {}
  };
  const t = dictionaries[locale].consent;
  if (choice === "yes") return <GoogleAnalytics gaId={id} />;
  if (choice !== null) return null;
  return (
    <div role="region" aria-label="Analytics" className="fixed inset-x-0 bottom-0 z-30 border-t bg-white p-4 shadow-lg">
      <div className="wrap flex flex-wrap items-center gap-3 text-sm">
        <p className="flex-1">{t.text}</p>
        <button className="btn btn-outline" onClick={() => choose("no")}>{t.decline}</button>
        <button className="btn btn-outline" onClick={() => choose("yes")}>{t.accept}</button>
      </div>
    </div>
  );
}
