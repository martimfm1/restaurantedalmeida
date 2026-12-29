import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Restaurante D'Almeida | Oliveira de Azeméis",
    template: "%s | Restaurante D'Almeida",
  },
  description:
    "Proposta conceptual de website para o Restaurante D'Almeida, em Oliveira de Azeméis. Conteúdos demonstrativos sujeitos a validação.",
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName: "Restaurante D'Almeida",
    title: "Restaurante D'Almeida",
    description: "Proposta conceptual · Conteúdos demonstrativos.",
  },
  robots: { index: false, follow: false },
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
