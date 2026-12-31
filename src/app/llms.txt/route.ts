import { ementa } from "@/content/ementa";
import { perguntas } from "@/content/perguntas";
import { restaurant, siteUrl } from "@/content/restaurant";

export const dynamic = "force-static";

/** Resumo em texto simples para assistentes de IA. Só inclui a ementa depois de confirmada. */
export function GET() {
  const { name, city, country, tagline, phone, location, social } = restaurant;
  const linhas = [
    `# ${name}`,
    "",
    `> Restaurante de cozinha portuguesa em ${city}, ${country}. ${tagline}`,
    "",
    "## Contactos",
    `- Morada: ${location.address.rua}, ${location.address.codigoPostal} ${city}`,
    `- Telefone e reservas: ${phone.display} (${phone.tel})`,
    `- [Mapa](${location.mapsUrl})`,
    `- [Instagram](${social.instagram})`,
    `- [Site](${siteUrl})`,
    "",
    "## Perguntas frequentes",
    ...perguntas.map((p) => `- ${p.pergunta} ${p.resposta}`),
  ];
  if (ementa.confirmada)
    linhas.push("", "## Ementa", ...ementa.capitulos.map((c) => `- ${c.titulo}: ${c.pratos.map((p) => p.nome).join(", ")}`));
  return new Response(linhas.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
