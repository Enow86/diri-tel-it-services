import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // VERCEL_ENV and CONTEXT name the deployment type on Vercel and Netlify.
  const deploy = process.env.VERCEL_ENV || process.env.CONTEXT;
  // Nothing is listed until SITE_LIVE is "true", and preview deployments never are.
  if (process.env.SITE_LIVE !== "true" || (deploy && deploy !== "production")) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
