"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Instagram, MapPin, Menu, Phone, X } from "lucide-react";
import { restaurant } from "@/content/restaurant";

const phone = restaurant.phone.tel;
const maps = restaurant.location.mapsUrl;
const instagram = restaurant.social.instagram;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Restaurante D'Almeida, início">
          <Image src="/logo.jpg" alt="Logótipo do Restaurante D'Almeida" width={156} height={72} priority />
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#casa">A casa</a><a href="#ambiente">O ambiente</a><a href="#visita">Como chegar</a>
        </nav>
        <a className="header-phone" href={`tel:${phone}`}>Ligar para reservar <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>
      {menuOpen && <nav className="mobile-menu" aria-label="Navegação móvel">
        <a href="#casa" onClick={closeMenu}>A casa <ArrowUpRight size={17} /></a>
        <a href="#ambiente" onClick={closeMenu}>O ambiente <ArrowUpRight size={17} /></a>
        <a href="#visita" onClick={closeMenu}>Como chegar <ArrowUpRight size={17} /></a>
        <a href={`tel:${phone}`} onClick={closeMenu}>Ligar para reservar <Phone size={17} /></a>
      </nav>}

      <section className="hero" id="inicio">
        <div className="hero-photo" role="img" aria-label="Mesa de restaurante preparada para uma refeição" />
        <div className="hero-copy">
          <p className="eyebrow">OLIVEIRA DE AZEMÉIS · PORTUGAL</p>
          <h1>Há sempre lugar<br />à <em>nossa mesa.</em></h1>
          <div className="hero-foot">
            <p>{restaurant.tagline}</p>
            <a href="#casa" className="scroll-link">Conheça a casa <ArrowDownRight size={18} /></a>
          </div>
        </div>
        <span className="hero-side-note">RESTAURANTE D'ALMEIDA</span>
      </section>

      <section className="welcome" id="casa">
        <div className="welcome-label"><span className="eyebrow">A CASA</span><span className="small-index">01 — D'ALMEIDA</span></div>
        <div className="welcome-content">
          <h2>Uma mesa posta.<br /><em>Tempo para estar.</em></h2>
          <div className="welcome-text">
            <p className="lead">No D'Almeida, a mesa é o ponto de encontro.</p>
            <p>É onde a conversa continua, onde se fazem planos e onde sabe bem ficar mais um pouco. Queremos receber cada pessoa com a atenção que merece.</p>
            <a className="underlined-link" href={`tel:${phone}`}>Fale connosco <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="interlude" id="ambiente">
        <div className="interlude-image" role="img" aria-label="Interior acolhedor de um restaurante" />
        <div className="interlude-copy">
          <span className="eyebrow">À VOLTA DA MESA</span>
          <p>O melhor da refeição também está no tempo que passamos juntos.</p>
          <span className="handwritten">D'Almeida</span>
        </div>
      </section>

      <section className="details">
        <div className="details-heading"><span className="eyebrow">UM LUGAR PARA PARTILHAR</span><h2>Entre, sente-se<br />e esteja <em>à vontade.</em></h2></div>
        <div className="details-photo" role="img" aria-label="Pormenor de uma mesa num restaurante" />
        <p className="details-note">Estamos em Oliveira de Azeméis. Para combinar a sua visita, basta ligar.</p>
      </section>

      <section className="visit" id="visita">
        <div className="visit-main">
          <span className="eyebrow">ENCONTRE-NOS</span>
          <h2>Guardamos-lhe<br /><em>um lugar.</em></h2>
          <p>Para reservar mesa ou esclarecer alguma questão, entre em contacto connosco por telefone.</p>
          <a className="phone-link" href={`tel:${phone}`}><Phone size={17} /> {restaurant.phone.display} <ArrowUpRight size={18} /></a>
          <a className="directions-link" href={maps} target="_blank" rel="noreferrer"><MapPin size={16} /> Ver localização no Google Maps</a>
        </div>
        <div className="visit-aside"><span className="eyebrow">OLIVEIRA DE AZEMÉIS</span><p>Restaurante<br />D'Almeida</p><a href={maps} target="_blank" rel="noreferrer">Abrir mapa <ArrowUpRight size={15} /></a></div>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <a className="footer-brand" href="#inicio"><Image src="/logo.jpg" alt="Logótipo do Restaurante D'Almeida" width={150} height={70} /></a>
          <p>{restaurant.tagline}</p>
          <div className="footer-links">
            <a href={instagram} target="_blank" rel="noreferrer" aria-label="Instagram do Restaurante D'Almeida"><Instagram size={19} /></a>
            <a href={`tel:${phone}`} aria-label="Ligar para o restaurante"><Phone size={18} /></a>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Restaurante D'Almeida</span><span>Oliveira de Azeméis, Portugal</span><a href="#inicio">Voltar ao início ↑</a></div>
      </footer>
    </main>
  );
}
