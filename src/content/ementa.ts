export type Prato = { nome: string; descricao: string; preco?: string };
export type Capitulo = { id: "entradas" | "peixe" | "carne" | "sobremesas"; titulo: string; pratos: Prato[] };

/**
 * ATENÇÃO: pratos de exemplo, ainda não confirmados pelo restaurante.
 * Quando a ementa real chegar, substituir os pratos (o preço é opcional e só
 * aparece se for preenchido) e mudar `confirmada` para true: o aviso de
 * ementa ilustrativa desaparece do site.
 */
export const ementa: { confirmada: boolean; capitulos: Capitulo[] } = {
  confirmada: false,
  capitulos: [
    {
      id: "entradas",
      titulo: "Entradas",
      pratos: [
        { nome: "Caldo verde", descricao: "Couve cortada fina, batata e uma rodela de chouriço." },
        { nome: "Pão e azeitonas", descricao: "Pão de forno, azeitonas temperadas e azeite." },
        { nome: "Chouriço assado", descricao: "Assado na brasa e cortado na mesa." },
      ],
    },
    {
      id: "peixe",
      titulo: "Peixe",
      pratos: [
        { nome: "Bacalhau no forno", descricao: "Com batata assada, cebola e azeite." },
        { nome: "Polvo à lagareiro", descricao: "Batata a murro, alho e azeite quente." },
        { nome: "Peixe grelhado", descricao: "Na grelha, com legumes e batata." },
      ],
    },
    {
      id: "carne",
      titulo: "Carne",
      pratos: [
        { nome: "Vitela assada", descricao: "Assada devagar, com batata dourada e arroz de forno." },
        { nome: "Rojões", descricao: "Com batata, castanha e um toque de cominhos." },
        { nome: "Costeleta grelhada", descricao: "Na brasa, com sal grosso e legumes." },
      ],
    },
    {
      id: "sobremesas",
      titulo: "Sobremesas",
      pratos: [
        { nome: "Pudim de ovos", descricao: "Feito em banho-maria, com caramelo escuro." },
        { nome: "Arroz doce", descricao: "Cremoso, com canela por cima." },
        { nome: "Doce da casa", descricao: "Pergunte qual é o de hoje." },
      ],
    },
  ],
};
