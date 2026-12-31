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
