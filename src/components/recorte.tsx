"use client";

import { useEffect, useRef } from "react";
import { animate, onScroll, stagger } from "animejs";
import type { Cena } from "@/components/livro/arte";

/** Cena de papel recortado: os planos levantam-se um a um, como no livro. */
export function Recorte({ cena, inicio = "scroll", className = "" }: { cena: Cena; inicio?: "scroll" | "carregar"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const planos = Array.from(el.querySelectorAll<HTMLElement>(".plano"));
    const levantar = animate(planos, {
      rotateX: [-88, 0],
      duration: 1100,
      delay: stagger(110, { start: inicio === "carregar" ? 500 : 0, from: "last" }),
      ease: "outBack(1.25)",
      autoplay: inicio === "carregar" ? true : onScroll({ target: el, enter: "78% start" }),
    });
    // Profundidade: os planos de trás afastam-se mais devagar
    const profundidade = planos.map((p, i) =>
      animate(p.firstElementChild!, {
        translateY: inicio === "carregar" ? ["0%", `${(planos.length - 1 - i) * 1.6}%`] : [`${(planos.length - 1 - i) * 1.1}%`, "0%"],
        ease: "linear",
        autoplay: onScroll({ target: el, enter: inicio === "carregar" ? "end end" : "end start", leave: inicio === "carregar" ? "start end" : "center center", sync: 0.6 }),
      }),
    );
    return () => {
      levantar.revert();
      profundidade.forEach((a) => a.revert());
    };
  }, [inicio]);

  return (
    <div ref={ref} className={`recorte ${className}`} aria-hidden="true">
      {cena.planos.map((p, i) => (
        <div key={i} className="plano">
          <svg viewBox={cena.caixa} preserveAspectRatio="xMidYMax slice" dangerouslySetInnerHTML={{ __html: p }} />
        </div>
      ))}
    </div>
  );
}
