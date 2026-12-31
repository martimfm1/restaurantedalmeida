"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { animate, createTimeline, createTimer, onScroll, spring, stagger, type Timeline } from "animejs";
import { ementa } from "@/content/ementa";
import { restaurant } from "@/content/restaurant";
import type { Estado, Zonas } from "./cena";

const { capitulos, confirmada } = ementa;

/** Duração total da linha de tempo ligada ao scroll e o ponto de repouso de cada capítulo. */
const TOTAL = 8000;
const REPOUSO = [1750, 3650, 5650, 7600];
const VIRAR = [2100, 4100, 6100];

const estadoInicial = (): Estado => ({
  capa: 0, vista: 0, entrada: 0, giroX: 0, giroY: 0,
  f0: 0, f1: 0, f2: 0,
  p0: 0, p1: 0, p2: 0, p3: 0,
});

/** Mede o espaço que o texto deixa livre para o livro. Acima de 860 px o enquadramento é fixo. */
function medirZonas(palco: HTMLElement, rosto: HTMLElement, painel: HTMLElement): Zonas {
  const { clientWidth: w, clientHeight: h } = palco;
  const deitado = h < 460 && w > h; // telemóvel na horizontal: texto à esquerda, livro à direita
  if (w >= 860 && !deitado) return null;
  if (deitado) {
    const x = painel.offsetLeft + painel.offsetWidth + 12;
    const area = { x, y: 8, w: w - x - 12, h: h - 16 };
    return { capa: { ...area, h: h - 40 }, menu: area };
  }
  const topo = rosto.offsetTop + rosto.offsetHeight + 12;
  const base = painel.offsetTop + painel.offsetHeight;
  return {
    capa: { x: 0, y: topo, w, h: base - topo },
    menu: { x: 0, y: 10, w, h: painel.offsetTop - 20 },
  };
}

function linhaDoTempo(estado: Estado, rosto: HTMLElement, painel: HTMLElement) {
  const tl = createTimeline({ autoplay: false, defaults: { ease: "linear" } });
  tl.add(rosto, { opacity: [1, 0], translateY: [0, -60], duration: 420, ease: "inQuad" }, 0)
    .add(estado, { vista: 1, duration: 1050, ease: "inOutSine" }, 0)
    .add(estado, { capa: 1, duration: 1000, ease: "inOutSine" }, 100)
    .add(painel, { opacity: [0, 1], duration: 300 }, 950)
    .add(estado, { p0: 1, duration: 520, ease: "outBack(1.4)" }, 1000);
  VIRAR.forEach((t, i) => {
    tl.add(estado, { [`p${i}`]: 0, duration: 380, ease: "inQuad" }, t)
      .add(estado, { [`f${i}`]: 1, duration: 800, ease: "inOutSine" }, t + 200)
      .add(estado, { [`p${i + 1}`]: 1, duration: 520, ease: "outBack(1.4)" }, t + 840);
  });
  tl.add({ v: 0 }, { v: 1, duration: 1 }, TOTAL - 1);
  return tl;
}

export function Livro() {
  const trilho = useRef<HTMLElement>(null);
  const tela = useRef<HTMLCanvasElement>(null);
  const rosto = useRef<HTMLDivElement>(null);
  const painel = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(-1);
  const [semTresD, setSemTresD] = useState(false);

  const irPara = useCallback((i: number) => {
    const el = trilho.current;
    if (!el) return;
    const curso = el.offsetHeight - window.innerHeight;
    const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: el.offsetTop + (i < 0 ? 0 : (REPOUSO[i] / TOTAL) * curso),
      behavior: calmo ? "auto" : "smooth",
    });
  }, []);

  // Ligações #ementa abrem o livro no primeiro capítulo
  useEffect(() => {
    if (semTresD) return;
    const abrir = (e?: Event) => {
      if (location.hash !== "#ementa") return;
      e?.preventDefault();
      irPara(0);
    };
    const clique = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href="#ementa"]');
      if (!a) return;
      e.preventDefault();
      history.replaceState(null, "", "#ementa");
      irPara(0);
    };
    abrir();
    window.addEventListener("hashchange", abrir);
    document.addEventListener("click", clique);
    return () => {
      window.removeEventListener("hashchange", abrir);
      document.removeEventListener("click", clique);
    };
  }, [irPara, semTresD]);

  useEffect(() => {
    const canvas = tela.current!;
    const el = trilho.current!;
    const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const estado = estadoInicial();
    const limpar: Array<() => void> = [];
    let vivo = true;

    const arrancar = async () => {
      let cena: Awaited<ReturnType<typeof import("./cena").criarCena>>;
      try {
        const { criarCena } = await import("./cena");
        const css = getComputedStyle(document.documentElement);
        cena = await criarCena(canvas, capitulos, estado, {
          titulo: css.getPropertyValue("--titulo"),
          texto: css.getPropertyValue("--texto"),
        });
      } catch {
        if (vivo) setSemTresD(true); // sem WebGL: a ementa passa a lista
        return;
      }
      if (!vivo) return cena.destruir();
      limpar.push(() => cena.destruir());

      const tl: Timeline = linhaDoTempo(estado, rosto.current!, painel.current!);
      let cap = -1;
      const marcar = () => {
        const t = tl.currentTime;
        const novo = t < 850 ? -1 : t < VIRAR[0] + 600 ? 0 : t < VIRAR[1] + 600 ? 1 : t < VIRAR[2] + 600 ? 2 : 3;
        if (novo !== cap) setAtual((cap = novo));
      };

      const obs = calmo
        ? onScroll({
            target: el, enter: "start start", leave: "end end",
            onUpdate: (o) => {
              const t = o.progress * TOTAL;
              const i = t < 700 ? -1 : t < 2700 ? 0 : t < 4700 ? 1 : t < 6700 ? 2 : 3;
              tl.seek(i < 0 ? 0 : REPOUSO[i]);
              marcar();
            },
          })
        : onScroll({ target: el, enter: "start start", leave: "end end", sync: 0.55 }).link(tl);
      limpar.push(() => {
        obs.revert();
        tl.revert();
      });

      if (calmo) estado.entrada = 1;
      else {
        const entrar = animate(estado, {
          entrada: 1, duration: 1300, ease: "outExpo",
          autoplay: onScroll({ target: el, enter: "55% start" }),
        });
        limpar.push(() => entrar.revert());
      }
      canvas.dataset.pronto = "sim";

      // O livro ocupa sempre o espaço que o texto deixa livre
      let assinatura = "";
      let zonas: Zonas = null;
      const palco = canvas.parentElement!;
      const medir = () => {
        zonas = medirZonas(palco, rosto.current!, painel.current!);
        assinatura = "";
      };
      medir();
      const ro = new ResizeObserver(medir);
      [palco, rosto.current!, painel.current!].forEach((n) => ro.observe(n));
      limpar.push(() => ro.disconnect());
      // O iOS descarta o contexto WebGL em segundo plano: redesenhar quando volta
      const refazer = () => { assinatura = ""; };
      canvas.addEventListener("webglcontextrestored", refazer);
      limpar.push(() => canvas.removeEventListener("webglcontextrestored", refazer));

      // Desenha apenas quando algo muda
      const relogio = createTimer({
        onUpdate: (r) => {
          if (!calmo) marcar();
          const nova = `${Object.values(estado).map((v) => v.toFixed(4)).join()}|${canvas.clientWidth}x${canvas.clientHeight}`;
          const flutua = !calmo && estado.vista < 0.98;
          if (nova === assinatura && !flutua) return;
          assinatura = nova;
          cena.desenhar(r.currentTime, calmo, zonas);
        },
      });
      limpar.push(() => relogio.revert());
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? relogio.play() : relogio.pause()));
      io.observe(el);
      limpar.push(() => io.disconnect());

      // Arrastar para espreitar o livro de outros ângulos
      let inicio: { x: number; y: number; gx: number; gy: number } | null = null;
      const baixo = (e: PointerEvent) => {
        inicio = { x: e.clientX, y: e.clientY, gx: estado.giroX, gy: estado.giroY };
        canvas.setPointerCapture(e.pointerId);
      };
      const move = (e: PointerEvent) => {
        if (!inicio) return;
        estado.giroY = Math.max(-0.9, Math.min(0.9, inicio.gy - (e.clientX - inicio.x) * 0.004));
        if (e.pointerType === "mouse")
          estado.giroX = Math.max(-0.32, Math.min(0.5, inicio.gx + (e.clientY - inicio.y) * 0.003));
      };
      const cima = () => {
        if (!inicio) return;
        inicio = null;
        animate(estado, { giroX: 0, giroY: 0, ease: spring({ stiffness: 70, damping: 11 }) });
      };
      canvas.addEventListener("pointerdown", baixo);
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerup", cima);
      canvas.addEventListener("pointercancel", cima);
      limpar.push(() => {
        canvas.removeEventListener("pointerdown", baixo);
        canvas.removeEventListener("pointermove", move);
        canvas.removeEventListener("pointerup", cima);
        canvas.removeEventListener("pointercancel", cima);
      });
    };

    // O 3D só carrega quando a secção está perto
    const perto = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        perto.disconnect();
        arrancar();
      },
      { rootMargin: "120% 0px" },
    );
    perto.observe(el);
    limpar.push(() => perto.disconnect());

    return () => {
      vivo = false;
      limpar.reverse().forEach((f) => f());
    };
  }, []);

  // O texto do capítulo entra quando a página assenta
  useEffect(() => {
    if (atual < 0 || !painel.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = animate(painel.current.querySelectorAll(`[data-capitulo="${atual}"] [data-linha]`), {
      opacity: [0, 1], translateX: [-18, 0], duration: 520, delay: stagger(60), ease: "outCubic",
    });
    return () => {
      a.complete();
    };
  }, [atual]);

  return (
    <section ref={trilho} id="livro" className={semTresD ? "trilho sem-3d" : "trilho"}>
      <div className="palco">
        <canvas ref={tela} className="tela" aria-hidden="true" />

        <div ref={rosto} className="rosto" inert={atual >= 0}>
          <h2>A ementa</h2>
          <p>Abra o livro e vire as páginas, das entradas às sobremesas.</p>
          <a className="botao" href="#ementa">Abrir o livro</a>
        </div>

        <div ref={painel} className="painel" id="ementa" data-ativo={atual >= 0 || undefined}>
          <nav className="indice" aria-label="Capítulos da ementa">
            {capitulos.map((c, i) => (
              <button key={c.id} type="button" onClick={() => irPara(i)} aria-current={atual === i || undefined}>{c.titulo}</button>
            ))}
          </nav>
          <div className="capitulos">
            {capitulos.map((c, i) => (
              <section key={c.id} className="capitulo" data-capitulo={i} data-atual={atual === i || undefined} aria-label={c.titulo}>
                <h3>{c.titulo}</h3>
                <ul>
                  {c.pratos.map((p) => (
                    <li key={p.nome} data-linha>
                      <span className="prato">{p.nome}{p.preco && <span className="preco">{p.preco}</span>}</span>
                      <span className="descricao">{p.descricao}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          {!confirmada && (
            <p className="nota">Ementa ilustrativa. Pratos do dia: <a href={`tel:${restaurant.phone.tel}`}>{restaurant.phone.display}</a></p>
          )}
        </div>
      </div>
    </section>
  );
}
