import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/restaurant";

// Aberto a todos, incluindo os motores de IA. /proposta fica fora dos resultados pela sua própria meta noindex.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
