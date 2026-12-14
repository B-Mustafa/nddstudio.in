import type { MetadataRoute } from "next";
import { origin, pages } from "@/lib/site";
import { serviceLinks } from "@/data/service-links";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...Object.keys(pages),
    ...Object.values(serviceLinks).map(({ slug }) => `/services/${slug}`),
  ];
  return paths.map(path => ({ url: new URL(path, origin).href }));
}
