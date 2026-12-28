import type { Metadata } from "next";
import { locales, type Locale } from "@/content/ui";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  process.env.URL || // set by Netlify
  "http://localhost:3000"
).replace(/\/$/, "");

export const siteName = "DIRI TEL/IT Services";

export const contact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  phone: process.env.NEXT_PUBLIC_PHONE || "",
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP || "").replace(/\D/g, ""),
  address: process.env.NEXT_PUBLIC_ADDRESS || "",
  map: process.env.NEXT_PUBLIC_MAP_EMBED_URL || "",
};

export const socials = [
  ["LinkedIn", process.env.NEXT_PUBLIC_LINKEDIN_URL || ""],
  ["Facebook", process.env.NEXT_PUBLIC_FACEBOOK_URL || ""],
  ["X", process.env.NEXT_PUBLIC_X_URL || ""],
] as const;

export function pageMeta(locale: Locale, path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])), "x-default": `/en${path}` },
    },
    openGraph: { title, description, url: `/${locale}${path}`, siteName, locale: locale === "fr" ? "fr_CM" : "en_CM", type: "website", images: ["/opengraph-image"] },
  };
}
