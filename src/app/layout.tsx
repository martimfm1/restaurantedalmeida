import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.restaurantedalmeida.pt"),
  title: {
    default: "Restaurante D'Almeida | Oliveira de Azeméis",
    template: "%s | Restaurante D'Almeida",
  },
  description:
    "Sabores de sempre, preparados com paixão. Descubra o Restaurante D'Almeida, em Oliveira de Azeméis.",
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName: "Restaurante D'Almeida",
    title: "Restaurante D'Almeida",
    description: "Sabores de sempre, preparados com paixão.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#4F493F",
  width: "device-width",
  initialScale: 1,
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
