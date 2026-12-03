import type { MetadataRoute } from "next";
import { site } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = site.origin;
  return origin ? ["/", "/contacto"].map((path) => ({ url: new URL(path, origin).href })) : [];
}
