"use client";

import { useEffect, useId, useRef } from "react";
import { animate, stagger } from "animejs";

const LETRAS = [0, 122, 212, 300, 412, 512, 556, 672, 764];
const LINHA = 79; // altura do traço que atravessa o logótipo

/** Logótipo. Com `animar`, as letras abrem a partir do traço central. */
export function Marca({ animar = false, decorativa = false, className }: { animar?: boolean; decorativa?: boolean; className?: string }) {
  const id = `m${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!animar || !ref.current) return;
    const faixas = ref.current.querySelectorAll("clipPath rect");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      faixas.forEach((r) => {
        r.setAttribute("y", "0");
        r.setAttribute("height", "215");
      });
      return;
    }
    const a = animate(faixas, {
      y: [LINHA - 1, 0],
      height: [3, 215],
      duration: 1300,
      delay: stagger(75, { start: 250 }),
      ease: "inOutQuart",
    });
    return () => {
      a.revert();
    };
  }, [animar]);

  return (
    <svg ref={ref} className={className} viewBox="0 0 764 215" {...(decorativa ? { "aria-hidden": true } : { role: "img", "aria-label": "Restaurante D’Almeida, d’alma e tradição" })}>
      {animar && (
        <clipPath id={id}>
          {LETRAS.slice(0, -1).map((x, i) => (
            <rect key={x} x={x} width={LETRAS[i + 1] - x + 0.5} y={LINHA - 1} height={3} />
          ))}
        </clipPath>
      )}
      <g clipPath={animar ? `url(#${id})` : undefined} className={animar ? "marca-recorte" : undefined}>
        <use href="/marca.svg#m" />
      </g>
    </svg>
  );
}
