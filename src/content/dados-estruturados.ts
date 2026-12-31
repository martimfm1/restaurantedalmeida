import { ementa } from "./ementa";
import { perguntas } from "./perguntas";
import { restaurant, siteUrl } from "./restaurant";

const { phone, location, social, city } = restaurant;
const id = `${siteUrl}/#restaurante`;

/** JSON-LD da página. A ementa só entra quando estiver confirmada, para não publicar pratos de exemplo. */
export const dadosEstruturados = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Restaurant",
      "@id": id,
      name: restaurant.name,
      url: siteUrl,
      slogan: restaurant.assinatura,
      description: `Restaurante de cozinha portuguesa em ${city}. ${restaurant.tagline}`,
      foundingDate: String(restaurant.desde),
      telephone: phone.tel,
      image: `${siteUrl}/opengraph-image.png`,
      logo: `${siteUrl}/logo.png`,
      servesCuisine: "Portuguesa",
      acceptsReservations: true,
      address: {
        "@type": "PostalAddress",
        streetAddress: location.address.rua,
        postalCode: location.address.codigoPostal,
        addressLocality: city,
        addressCountry: "PT",
      },
      hasMap: location.mapsUrl,
      sameAs: [social.instagram],
      ...(ementa.confirmada && {
        hasMenu: {
          "@type": "Menu",
          url: `${siteUrl}/#ementa`,
          hasMenuSection: ementa.capitulos.map((c) => ({
            "@type": "MenuSection",
            name: c.titulo,
            hasMenuItem: c.pratos.map((p) => ({ "@type": "MenuItem", name: p.nome, description: p.descricao })),
          })),
        },
      }),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#site`,
      url: siteUrl,
      name: restaurant.name,
      inLanguage: "pt-PT",
      publisher: { "@id": id },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#perguntas`,
      mainEntity: perguntas.map((p) => ({
        "@type": "Question",
        name: p.pergunta,
        acceptedAnswer: { "@type": "Answer", text: p.resposta },
      })),
    },
  ],
};
