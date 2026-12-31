import "@fontsource/italiana/400.css";
import "@fontsource-variable/hanken-grotesk/wght.css";
import "./site.css";
import type { Metadata } from "next";
import Image from "next/image";
import { Casa } from "@/components/casa";
import { Livro } from "@/components/livro/livro";
import { Marca } from "@/components/marca";
import { cenasEspaco, mesaPosta } from "@/components/livro/arte";
import { Topo } from "@/components/topo";
import { Recorte } from "@/components/recorte";
import { espaco } from "@/content/espaco";
import { dadosEstruturados } from "@/content/dados-estruturados";
import { perguntas } from "@/content/perguntas";
import { restaurant } from "@/content/restaurant";

const { phone, location, social, city } = restaurant;

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <a className="saltar" href="#casa">Saltar para o conteúdo</a>
      <noscript>
        <style>{`.marca-recorte{clip-path:none}.trilho{height:auto}.palco{position:static;height:auto}.tela,.rosto{display:none}.painel{position:static;max-height:none;transform:none;opacity:1;visibility:visible}.capitulo{position:static;visibility:visible}`}</style>
      </noscript>

      <Topo />

      <main>
        <section id="inicio" className="abertura">
          <h1>
            <span className="so-leitor">Restaurante D’Almeida, em {city}</span>
            <Marca animar decorativa />
          </h1>
          <div className="abertura-texto">
            <p>Cozinha portuguesa, de sabores de sempre, em {city}.</p>
            <div>
              <a className="botao" href={`tel:${phone.tel}`}>Ligar para reservar</a>
              <a className="ligacao" href="#casa">Conhecer a casa</a>
            </div>
          </div>
          <Recorte cena={mesaPosta} inicio="carregar" className="mesa-posta" />
        </section>

        <Casa frase="Sabores de sempre, preparados com paixão.">
          <p>
            O D’Almeida abriu em {restaurant.desde}, em {city}. É novo na rua, mas a cozinha olha para trás: para os pratos que todos conhecemos e que apetece repetir.
          </p>
        </Casa>

        <section className="assinatura" aria-label="D’alma e tradição">
          <div>
            <h3>D’alma</h3>
            <p>Cozinhar com gosto e receber quem chega como se já fosse da casa.</p>
          </div>
          <div>
            <h3>e tradição</h3>
            <p>Comida portuguesa sem disfarces, servida à mesa e com tempo para conversar.</p>
          </div>
        </section>

        <section id="espaco" className="espaco">
          <h2>Entre, a mesa está posta</h2>
          <div className="quadros">
            {espaco.map(({ id, titulo, foto }) => (
              <figure key={id} className={`quadro quadro-${id}`}>
                {foto ? (
                  <Image src={foto.src} alt={foto.alt} fill sizes="(max-width: 859px) 100vw, 60vw" />
                ) : (
                  <Recorte cena={cenasEspaco[id]} />
                )}
                <figcaption>
                  {titulo}
                  {!foto && <small>Ilustração provisória. Aqui entra a fotografia.</small>}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <Livro />

        <section id="perguntas" className="perguntas">
          <h2>Antes de vir</h2>
          <dl>
            {perguntas.map((p) => (
              <div key={p.pergunta}>
                <dt>{p.pergunta}</dt>
                <dd>{p.resposta}</dd>
              </div>
            ))}
          </dl>
        </section>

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
        <div>
          <p>© {new Date().getFullYear()} {restaurant.name}</p>
          <p>made by <a href="https://silentra.me" target="_blank" rel="noopener">silentra</a></p>
        </div>
      </footer>

      <a className="ligar" href={`tel:${phone.tel}`}>Ligar para reservar</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados).replace(/</g, "\\u003c") }} />
    </>
  );
}
