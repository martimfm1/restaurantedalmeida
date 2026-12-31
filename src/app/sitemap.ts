import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/restaurant";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }];
}
