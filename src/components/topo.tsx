"use client";

import { useEffect, useState } from "react";
import { Marca } from "@/components/marca";

/** Barra de topo. O logótipo pequeno só aparece depois de o grande sair do ecrã. */
export function Topo() {
  const [saiu, setSaiu] = useState(false);

  useEffect(() => {
    const grande = document.querySelector(".abertura h1");
    if (!grande) return;
    const io = new IntersectionObserver(([e]) => setSaiu(!e.isIntersecting), { rootMargin: "-72px 0px 0px" });
    io.observe(grande);
    return () => io.disconnect();
  }, []);

  return (
    <header className="topo">
      <a className="topo-marca" data-visivel={saiu || undefined} href="#inicio" aria-label="Voltar ao início"><Marca /></a>
      <nav aria-label="Principal">
        <a href="#casa">A casa</a>
        <a href="#espaco">Espaço</a>
        <a href="#ementa">Ementa</a>
        <a href="#visitar">Visitar</a>
      </nav>
    </header>
  );
}
