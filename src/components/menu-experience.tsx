"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Phone } from "lucide-react";
import { demoDishes, demoMenuCategories } from "@/content/demo-menu";
import { restaurant } from "@/content/restaurant";

export function MenuExperience() {
  const [activeCategory, setActiveCategory] = useState<string>("Todos");
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion ?? true;
  const visibleDishes =
    activeCategory === "Todos"
      ? demoDishes
      : demoDishes.filter((dish) => dish.category === activeCategory);

  return (
    <section className="menu-section" id="ementa" aria-labelledby="menu-title">
      <div className="menu-topline">
        <p className="eyebrow">UMA AMOSTRA DA EMENTA</p>
        <span className="menu-edition">PROPOSTA VISUAL · DEMONSTRAÇÃO</span>
      </div>

      <div className="menu-intro">
        <div>
          <h2 id="menu-title">À mesa, tudo<br />ganha <em>sabor.</em></h2>
        </div>
        <div className="menu-intro-copy">
          <p>
            Uma primeira ideia de como os pratos podem ganhar destaque:
            imagem, detalhe e uma ementa simples de explorar.
          </p>
          <span className="demo-disclaimer">
            Demonstração: pratos, descrições, ilustrações e preços são exemplos
            fictícios e não representam a ementa oficial do restaurante.
          </span>
        </div>
      </div>

      <div className="menu-controls">
        <div className="menu-filters" role="group" aria-label="Filtrar pratos por categoria">
          {demoMenuCategories.map((category) => {
            const selected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                className={selected ? "menu-filter is-active" : "menu-filter"}
                aria-pressed={selected}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            );
          })}
        </div>
        <span className="menu-count">
          {String(visibleDishes.length).padStart(2, "0")} sugestões
        </span>
      </div>

      <motion.div
        className="dish-grid"
        layout
        role="group"
        aria-live="polite"
        aria-label="Pratos de demonstração"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleDishes.map((dish, index) => (
            <motion.article
              className="dish-card"
              key={dish.id}
              layout
              initial={reduceMotion ? false : { opacity: 0, y: 22, rotateX: -5 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: reduceMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
              whileHover={prefersReducedMotion ? undefined : { y: -7, rotateX: 2, rotateY: -1.5 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="dish-visual">
                <Image
                  src={dish.image}
                  alt={dish.imageAlt}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  priority={index === 0}
                />
                <span className="dish-visual-tag">Imagem conceptual</span>
                <span className="dish-visual-index">{String(index + 1).padStart(2, "0")}</span>
              </div>

              <div className="dish-card-copy">
                <div className="dish-card-meta">
                  <span>{dish.category}</span>
                  {dish.note ? <span>{dish.note}</span> : null}
                </div>
                <div className="dish-card-title-row">
                  <h3>{dish.name}</h3>
                  <span className="dish-price">{dish.price}</span>
                </div>
                <p>{dish.description}</p>
                <span className="dish-price-note">Preço de demonstração</span>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="menu-bottom">
        <div>
          <span className="menu-bottom-kicker">UMA EMENTA À MEDIDA DA CASA</span>
          <p>Os pratos e os valores finais serão definidos com o restaurante.</p>
        </div>
        <a className="menu-contact-link" href={`tel:${restaurant.phone.tel}`}>
          Falar sobre reservas <Phone aria-hidden="true" size={16} />
        </a>
      </div>

      <a className="menu-next-link" href="#contactos">
        Continuar a explorar <ArrowDownRight aria-hidden="true" size={17} />
      </a>
    </section>
  );
}
