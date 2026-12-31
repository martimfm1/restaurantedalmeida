import "@fontsource/italiana/400.css";
import "@fontsource-variable/hanken-grotesk/wght.css";
import "./site.css";
import { Casa } from "@/components/casa";
import { Livro } from "@/components/livro/livro";
import { Marca } from "@/components/marca";
import { restaurant } from "@/content/restaurant";

const { phone, location, social, city } = restaurant;

const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: restaurant.name,
  slogan: restaurant.assinatura,
  telephone: phone.tel,
  servesCuisine: "Portuguesa",
  address: { "@type": "PostalAddress", streetAddress: location.address.rua, postalCode: location.address.codigoPostal, addressLocality: city, addressCountry: "PT" },
  hasMap: location.mapsUrl,
  sameAs: [social.instagram],
};

export default function Home() {
  return (
    <>
      <a className="saltar" href="#casa">Saltar a animação</a>
      <noscript>
        <style>{`.marca-recorte{clip-path:none}.trilho{height:auto}.palco{position:static;height:auto}.tela{display:none}.painel{position:static;opacity:1;visibility:visible}.capitulo{position:static;visibility:visible}`}</style>
      </noscript>

      <main>
        <Livro />

        <Casa frase="Sabores de sempre, preparados com paixão.">
          <p>
            O D’Almeida abriu em {restaurant.desde}, em {city}. A assinatura diz ao que vem: d’alma e tradição.
          </p>
        </Casa>

        <section id="visitar" className="visitar">
          <h2>Guardamos-lhe mesa?</h2>
          <a className="telefone" href={`tel:${phone.tel}`}>{phone.display}</a>
          <p className="visitar-nota">As reservas fazem-se por telefone. Pergunte também pelo horário e pelos pratos do dia.</p>
          <ul>
            <li>
              <a href={location.mapsUrl} target="_blank" rel="noopener noreferrer">
                <span>Como chegar</span>
                <small>{location.address.rua}, {location.address.codigoPostal} {city}</small>
              </a>
            </li>
            <li>
              <a href={social.instagram} target="_blank" rel="noopener noreferrer">
                <span>Instagram</span>
                <small>@restaurantedalmeida_</small>
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer className="rodape">
        <Marca />
        <p>© {new Date().getFullYear()} {restaurant.name}. Website por Silentra.</p>
      </footer>

      <a className="ligar" href={`tel:${phone.tel}`}>Ligar para reservar</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
    </>
  );
}
