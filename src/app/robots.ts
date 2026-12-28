import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Nothing is listed until SITE_LIVE is "true", and preview deployments never are.
  if (process.env.SITE_LIVE !== "true" || (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production")) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
