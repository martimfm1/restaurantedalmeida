import type { cenasEspaco } from "@/components/livro/arte";

/**
 * Fotografias do restaurante. Enquanto `foto` for null aparece uma ilustração
 * com o aviso de que é provisória. Quando houver fotografia: colocar o ficheiro
 * em public/fotos/ e preencher `foto` com o caminho e o texto alternativo.
 */
export const espaco: Array<{
  id: keyof typeof cenasEspaco;
  titulo: string;
  foto: { src: string; alt: string } | null;
}> = [
  { id: "sala", titulo: "A sala", foto: null },
  { id: "cozinha", titulo: "A cozinha", foto: null },
  { id: "mesa", titulo: "A mesa", foto: null },
];
