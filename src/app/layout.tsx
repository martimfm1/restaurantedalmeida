import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/content/restaurant";

const titulo = "Restaurante D'Almeida | Cozinha portuguesa em Oliveira de Azeméis";
const descricao =
  "Restaurante de cozinha portuguesa em Oliveira de Azeméis. Sabores de sempre, preparados com paixão, na Rua Dr. Agostinho Gomes 7. Reservas: 256 691 177.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: titulo, template: "%s | Restaurante D'Almeida" },
  description: descricao,
  applicationName: "Restaurante D'Almeida",
  openGraph: { type: "website", locale: "pt_PT", siteName: "Restaurante D'Almeida", title: titulo, description: descricao },
  twitter: { card: "summary_large_image", title: titulo, description: descricao },
  robots: { index: true, follow: true, "max-image-preview": "large" },
};

export const viewport: Viewport = {
  themeColor: "#D2C2F2",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT">
      <body>{children}</body>
    </html>
  );
}
