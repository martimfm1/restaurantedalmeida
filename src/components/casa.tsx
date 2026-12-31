"use client";

import { useEffect, useRef } from "react";
import { animate, createDrawable, onScroll, splitText, stagger } from "animejs";
import { ramoDecorativo } from "@/components/livro/arte";

/** Frase da casa: as palavras assentam uma a uma e o ramo de oliveira cresce com o scroll. */
export function Casa({ frase, children }: { frase: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const divisao = splitText(el.querySelector("h2")!, { words: { wrap: "clip" } });
    const palavras = animate(divisao.words, {
      translateY: ["105%", "0%"], duration: 1000, delay: stagger(90), ease: "outQuart",
      autoplay: onScroll({ target: el, enter: "70% start" }),
    });
    const [caule, ...folhas] = Array.from(el.querySelectorAll<SVGPathElement>(".ramo path"));
    const desenho = animate(createDrawable(caule), {
      draw: ["0 0", "0 1"], ease: "linear",
      autoplay: onScroll({ target: el, enter: "end start", leave: "center center", sync: 0.5 }),
    });
    folhas.forEach((f) => {
      f.style.transformBox = "fill-box";
      f.style.transformOrigin = "center";
    });
    const crescer = animate(folhas, {
      scale: [0, 1], duration: 500, delay: stagger(60), ease: "outBack",
      autoplay: onScroll({ target: el, enter: "end start", leave: "center center", sync: 0.5 }),
    });
    return () => {
      palavras.revert();
      desenho.revert();
      crescer.revert();
      divisao.revert();
    };
  }, []);

  return (
    <section ref={ref} id="casa" className="casa">
      <svg className="ramo" viewBox="-175 -185 215 250" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ramoDecorativo }} />
      <div>
        <h2>{frase}</h2>
        {children}
      </div>
    </section>
  );
}
