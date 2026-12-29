"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Instagram,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { useState } from "react";

const phone = "+351256691177";
const instagram = "https://www.instagram.com/restaurantedalmeida_?fqnt=MXR4Z3YyazRycTdjMA==";
const maps = "https://maps.app.goo.gl/CCUAd6MamXrGh6c96?g_st=ic";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const reveal = reduceMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : fadeUp;

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Restaurante D'Almeida — início">
          <span className="wordmark-main">D&apos;ALMEIDA</span>
          <span className="wordmark-sub">RESTAURANTE · OLIVEIRA DE AZEMÉIS</span>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#restaurante">O restaurante</a>
          <a href="#ambiente">Ambiente</a>
          <a href="#visite">Localização</a>
        </nav>

        <a className="header-call" href={`tel:${phone}`}>
          <span>Reservar mesa</span>
          <ArrowUpRight size={15} strokeWidth={1.6} />
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {menuOpen && (
        <motion.nav
          className="mobile-menu"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          aria-label="Navegação móvel"
        >
          <a href="#restaurante" onClick={closeMenu}>O restaurante <ArrowUpRight size={18} /></a>
          <a href="#ambiente" onClick={closeMenu}>Ambiente <ArrowUpRight size={18} /></a>
          <a href="#visite" onClick={closeMenu}>Localização <ArrowUpRight size={18} /></a>
          <a href={`tel:${phone}`} onClick={closeMenu}>Ligar para reservar <Phone size={18} /></a>
        </motion.nav>
      )}

      <section className="hero" id="inicio">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-content">
          <motion.p
            className="eyebrow hero-eyebrow"
            initial="hidden"
            animate="visible"
            variants={reveal}
            transition={{ duration: 0.8 }}
          >
            OLIVEIRA DE AZEMÉIS · PORTUGAL
          </motion.p>
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={reveal}
            transition={{ duration: 0.9, delay: 0.12 }}
          >
            Sabores de sempre,
            <br />
            <em>preparados com paixão.</em>
          </motion.h1>
          <motion.div
            className="hero-bottom"
            initial="hidden"
            animate="visible"
            variants={reveal}
            transition={{ duration: 0.8, delay: 0.28 }}
          >
            <p>Há lugares que nos fazem sentir em casa.<br />À mesa, cada momento merece ser saboreado.</p>
            <a className="round-link" href="#restaurante" aria-label="Conhecer o restaurante">
              <ArrowDown size={20} strokeWidth={1.4} />
            </a>
          </motion.div>
        </div>
        <div className="hero-index"><span>01</span><i /> 03</div>
        <div className="hero-caption">UMA EXPERIÊNCIA À MESA</div>
      </section>

      <section className="intro section-pad" id="restaurante">
        <motion.div
          className="intro-kicker"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={reveal}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">BEM-VINDO AO D&apos;ALMEIDA</span>
          <span className="section-number">01 / O RESTAURANTE</span>
        </motion.div>
        <motion.div
          className="intro-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={reveal}
          transition={{ duration: 0.8 }}
        >
          <h2>Mais do que uma refeição.<br /><em>Um momento para ficar.</em></h2>
          <div className="intro-copy">
            <p className="intro-lead">Acreditamos que os melhores momentos acontecem à volta da mesa.</p>
            <p>Entre conversas demoradas e sabores que despertam memórias, convidamo-lo a fazer uma pausa e a desfrutar do prazer simples de estar à mesa.</p>
            <a className="text-link" href={`tel:${phone}`}>Fale connosco <ArrowUpRight size={16} /></a>
          </div>
        </motion.div>
      </section>

      <section className="statement">
        <div className="statement-image" role="img" aria-label="Ambiente acolhedor de restaurante" />
        <div className="statement-panel">
          <span className="eyebrow">A ESSÊNCIA</span>
          <p>O prazer de receber.<br /><em>A alegria de partilhar.</em></p>
          <span className="statement-mark">D&apos;</span>
        </div>
      </section>

      <section className="ambience section-pad" id="ambiente">
        <div className="ambience-heading">
          <div>
            <span className="eyebrow">O ESPAÇO</span>
            <h2>À mesa, <em>sem pressa.</em></h2>
          </div>
          <p>Um convite a desligar do ritmo lá fora e a aproveitar o que realmente importa.</p>
        </div>
        <div className="gallery-grid">
          <div className="gallery-photo gallery-photo-one" role="img" aria-label="Detalhe de uma mesa preparada" />
          <div className="gallery-note">
            <span className="note-star">✳</span>
            <p>Os bons momentos<br />sabem melhor<br /><em>quando são partilhados.</em></p>
            <span className="note-index">D&apos;ALMEIDA · DESDE SEMPRE À MESA</span>
          </div>
          <div className="gallery-photo gallery-photo-two" role="img" aria-label="Interior de um espaço de restauração" />
        </div>
      </section>

      <section className="visit" id="visite">
        <div className="visit-text">
          <span className="eyebrow">ESTAMOS À SUA ESPERA</span>
          <h2>A próxima boa<br /><em>memória começa aqui.</em></h2>
          <p>Estamos em Oliveira de Azeméis. Ligue-nos para reservar a sua mesa — teremos todo o gosto em recebê-lo.</p>
          <a className="visit-call" href={`tel:${phone}`}>
            <span><Phone size={17} /> 256 691 177</span>
            <ArrowUpRight size={19} />
          </a>
          <a className="map-link" href={maps} target="_blank" rel="noreferrer">
            <MapPin size={16} /> Ver localização no Google Maps
          </a>
        </div>
        <div className="visit-image" role="img" aria-label="Mesa de restaurante preparada para receber" />
      </section>

      <footer className="site-footer">
        <div className="footer-top">
          <a className="footer-wordmark" href="#inicio">D&apos;ALMEIDA<span>RESTAURANTE</span></a>
          <p>Sabores de sempre,<br /><em>preparados com paixão.</em></p>
          <div className="footer-socials">
            <a href={instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={19} /></a>
            <a href={`tel:${phone}`} aria-label="Telefone"><Phone size={18} /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Restaurante D&apos;Almeida</span>
          <span>OLIVEIRA DE AZEMÉIS, PORTUGAL</span>
          <a href="#inicio">VOLTAR AO TOPO ↑</a>
        </div>
      </footer>
    </main>
  );
}
