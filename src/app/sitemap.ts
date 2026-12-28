import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { divisions } from "@/content/services";
import { locales } from "@/content/ui";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", "/industries", "/projects", "/insights", "/contact", "/quote", "/privacy",
    ...divisions.map((d) => `/services/${d.slug}`), ...articles.map((a) => `/insights/${a.slug}`)];
  return paths.flatMap((p) => locales.map((l) => ({
    url: `${siteUrl}/${l}${p}`,
    alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${siteUrl}/${x}${p}`])) },
  })));
}
