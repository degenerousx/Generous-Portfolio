import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/services", "/projects", "/projects/generous9ja", "/contact"].map((path) => ({ url: siteUrl + path }));
}
