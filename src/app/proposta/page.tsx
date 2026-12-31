import Image from "next/image";
import { ArrowUpRight, Instagram, MapPin, Phone } from "lucide-react";
import { MenuExperience } from "@/components/menu-experience";
import { restaurant } from "@/content/restaurant";

const phone = restaurant.phone.tel;
const maps = restaurant.location.mapsUrl;
const instagram = restaurant.social.instagram;

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Saltar para o conteúdo</a>

      <div className="proposal-ribbon" role="note">
        <strong>PROPOSTA DE WEBSITE</strong>
        <span>Apresentação conceptual · Conteúdos demonstrativos</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Restaurante D'Almeida — início">
          <Image
            src="/logo.png"
            alt="Restaurante D'Almeida"
            width={180}
            height={84}
            priority
            sizes="(max-width: 640px) 132px, 180px"
          />
        </a>

        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#ementa">Ementa</a>
          <a href="#casa">A casa</a>
          <a href="#contactos">Contactos</a>
          <a href={instagram} target="_blank" rel="noopener noreferrer">
            Instagram <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        </nav>

        <a className="header-call" href={`tel:${phone}`}>
          <Phone aria-hidden="true" size={16} />
          <span>Ligar para reservar</span>
        </a>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">OLIVEIRA DE AZEMÉIS · PORTUGAL</p>
            <h1 id="hero-title">Restaurante<br /><em>D’Almeida.</em></h1>
            <p className="tagline">{restaurant.tagline}</p>
            <div className="hero-actions">
              <a className="button button-primary" href={`tel:${phone}`}>
                <Phone aria-hidden="true" size={17} />
                Ligar para reservar
              </a>
              <a className="text-link" href={maps} target="_blank" rel="noopener noreferrer">
                Ver localização <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </div>
          </div>

          <aside className="hero-aside" aria-label="Informações do restaurante">
            <span className="aside-label">FALE CONNOSCO</span>
            <a className="phone-number" href={`tel:${phone}`}>{restaurant.phone.display}</a>
            <span className="aside-rule" aria-hidden="true" />
            <p>Oliveira de Azeméis<br />Portugal</p>
            <a className="map-link" href={maps} target="_blank" rel="noopener noreferrer">
              Abrir no Google Maps <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </aside>
        </section>

        <section className="about-section" id="casa" aria-labelledby="about-title">
          <div className="about-heading">
            <p className="eyebrow">A CASA</p>
            <h2 id="about-title">Os sabores<br />de <em>sempre.</em></h2>
          </div>
          <div className="about-copy">
            <p className="about-lead">
              Há uma ideia simples na forma como o Restaurante D’Almeida se apresenta:
              sabores de sempre, preparados com paixão.
            </p>
            <p>
              É essa a identidade que queremos dar a conhecer. Um restaurante em
              Oliveira de Azeméis que convida a descobrir a sua proposta e a entrar
              em contacto para fazer uma reserva.
            </p>
            <a className="about-link" href={`tel:${phone}`}>
              Fale connosco <Phone aria-hidden="true" size={15} />
            </a>
          </div>
          <div className="about-signature" aria-hidden="true">
            <span>RESTAURANTE</span>
            <strong>D’Almeida</strong>
            <span>OLIVEIRA DE AZEMÉIS</span>
          </div>
        </section>

        <MenuExperience />

        <section className="contact-section" id="contactos" aria-labelledby="contact-title">
          <div className="contact-intro">
            <p className="eyebrow">CONTACTOS</p>
            <h2 id="contact-title">Estamos por<br /><em>perto.</em></h2>
          </div>

          <div className="contact-details">
            <a className="contact-row" href={`tel:${phone}`}>
              <span className="contact-icon"><Phone aria-hidden="true" size={19} /></span>
              <span className="contact-copy">
                <span className="contact-label">Telefone</span>
                <span className="contact-value">{restaurant.phone.display}</span>
              </span>
              <ArrowUpRight className="contact-arrow" aria-hidden="true" size={20} />
            </a>

            <a className="contact-row" href={maps} target="_blank" rel="noopener noreferrer">
              <span className="contact-icon"><MapPin aria-hidden="true" size={19} /></span>
              <span className="contact-copy">
                <span className="contact-label">Localização</span>
                <span className="contact-value">Oliveira de Azeméis, Portugal</span>
              </span>
              <ArrowUpRight className="contact-arrow" aria-hidden="true" size={20} />
            </a>

            <a className="contact-row" href={instagram} target="_blank" rel="noopener noreferrer">
              <span className="contact-icon"><Instagram aria-hidden="true" size={19} /></span>
              <span className="contact-copy">
                <span className="contact-label">Instagram</span>
                <span className="contact-value">@restaurantedalmeida_</span>
              </span>
              <ArrowUpRight className="contact-arrow" aria-hidden="true" size={20} />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#inicio" aria-label="Voltar ao início">
          <Image src="/logo.png" alt="" width={148} height={69} sizes="148px" />
        </a>
        <p>{restaurant.name}<br /><span>{restaurant.city}, {restaurant.country}</span></p>
        <a className="back-top" href="#inicio">Voltar ao início ↑</a>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Restaurante D’Almeida</span>
          <span>made by <a href="https://silentra.me" target="_blank" rel="noopener" style={{ textDecoration: "underline" }}>silentra</a></span>
          <span className="footer-demo-note">Proposta conceptual · Conteúdos por validar</span>
          <a href={instagram} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight aria-hidden="true" size={13} /></a>
        </div>
      </footer>

      <a className="mobile-call" href={`tel:${phone}`}>
        <Phone aria-hidden="true" size={17} /> Ligar para reservar
      </a>
    </>
  );
}
