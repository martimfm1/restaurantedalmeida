export const restaurant = {
  name: "Restaurante D'Almeida",
  tagline: "Sabores de sempre, preparados com paixão.",
  city: "Oliveira de Azeméis",
  country: "Portugal",
  phone: {
    display: "256 691 177",
    tel: "+351256691177",
  },
  social: {
    instagram: "https://www.instagram.com/restaurantedalmeida_?fqnt=MXR4Z3YyazRycTdjMA==",
  },
  location: {
    mapsUrl: "https://maps.app.goo.gl/CCUAd6MamXrGh6c96?g_st=ic",
    address: null as string | null,
  },
  // Preencher apenas depois de recolher a história diretamente com o proprietário.
  story: null as string | null,
  // A carta fica desligada até o conteúdo e os preços serem fornecidos e aprovados.
  menu: {
    published: false,
    categories: [] as Array<{
      name: string;
      items: Array<{ name: string; description?: string; price?: string }>;
    }>,
  },
  // Adicionar horários confirmados antes de os apresentar publicamente.
  openingHours: null as Array<{ day: string; hours: string }> | null,
} as const;
