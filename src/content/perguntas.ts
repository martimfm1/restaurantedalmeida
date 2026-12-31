import { restaurant } from "./restaurant";

const { city, phone, location, desde } = restaurant;

/** Respostas curtas e factuais. Só entra aqui o que está confirmado. */
export const perguntas = [
  {
    pergunta: "Onde fica o Restaurante D’Almeida?",
    resposta: `Na ${location.address.rua}, ${location.address.codigoPostal} ${city}.`,
  },
  {
    pergunta: "Como se reserva mesa?",
    resposta: `Por telefone, através do ${phone.display}.`,
  },
  {
    pergunta: "Que tipo de cozinha serve?",
    resposta: "Cozinha portuguesa, de sabores tradicionais.",
  },
  {
    pergunta: "Qual é o horário?",
    resposta: `Confirme o horário do dia pelo ${phone.display} antes de vir.`,
  },
  {
    pergunta: "Desde quando está aberto?",
    resposta: `O restaurante abriu em ${desde}.`,
  },
];
