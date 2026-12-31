/**
 * Endereço público do site. No Vercel usa o domínio de produção do projeto;
 * NEXT_PUBLIC_SITE_URL tem prioridade, se for definido.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://restaurantedalmeida.vercel.app");

export const restaurant = {
  name: "Restaurante D'Almeida",
  assinatura: "D’alma e tradição",
  desde: 2025,
  tagline: "Sabores de sempre, preparados com paixão.",
  city: "Oliveira de Azeméis",
  country: "Portugal",
  phone: {
    display: "256 691 177",
    tel: "+351256691177",
  },
  social: {
    instagram: "https://www.instagram.com/restaurantedalmeida_",
  },
  location: {
    mapsUrl: "https://maps.app.goo.gl/skCk4K62v5GrvaAj8",
    address: { rua: "Rua Dr. Agostinho Gomes 7", codigoPostal: "3720-154" },
  },
  // Preencher apenas depois de recolher a história diretamente com o proprietário.
  story: null as string | null,
  // Adicionar horários confirmados antes de os apresentar publicamente.
  openingHours: null as Array<{ day: string; hours: string }> | null,
} as const;
