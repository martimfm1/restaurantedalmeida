import "../globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proposta de website | Restaurante D'Almeida",
  description:
    "Demonstração conceptual de uma possível experiência digital para o Restaurante D'Almeida.",
  robots: { index: false, follow: false },
};

export default function ProposalLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
