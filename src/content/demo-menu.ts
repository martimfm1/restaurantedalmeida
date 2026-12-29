export type DemoDishCategory = "Peixe" | "Carne" | "Sobremesas";

export type DemoDish = {
  id: string;
  name: string;
  description: string;
  price: string;
  category: DemoDishCategory;
  image: string;
  imageAlt: string;
  note?: string;
};

export const demoMenuCategories = [
  { id: "Todos", label: "Toda a ementa" },
  { id: "Peixe", label: "Peixe" },
  { id: "Carne", label: "Carne" },
  { id: "Sobremesas", label: "Sobremesas" },
] as const;

export const demoDishes: DemoDish[] = [
  {
    id: "bacalhau-forno",
    name: "Bacalhau no forno",
    description: "Uma sugestão de bacalhau com batata assada, cebola e azeite.",
    price: "16,50 €",
    category: "Peixe",
    image: "/images/demo/bacalhau.svg",
    imageAlt: "Ilustração de um prato de bacalhau com batata e azeitonas.",
    note: "Sugestão de prato",
  },
  {
    id: "peixe-grelhado",
    name: "Peixe grelhado",
    description: "Peixe na grelha, acompanhado por legumes e batata.",
    price: "15,00 €",
    category: "Peixe",
    image: "/images/demo/peixe.svg",
    imageAlt: "Ilustração de um prato de peixe grelhado com ervas e legumes.",
  },
  {
    id: "carne-forno",
    name: "Carne assada no forno",
    description: "Carne assada lentamente, com batata dourada e legumes.",
    price: "14,50 €",
    category: "Carne",
    image: "/images/demo/carne.svg",
    imageAlt: "Ilustração de carne assada com batatas e ervas aromáticas.",
  },
  {
    id: "doce-casa",
    name: "Doce da casa",
    description: "Uma sobremesa para terminar a refeição com algo doce.",
    price: "4,50 €",
    category: "Sobremesas",
    image: "/images/demo/sobremesa.svg",
    imageAlt: "Ilustração de uma fatia de bolo com creme e frutos vermelhos.",
  },
];
