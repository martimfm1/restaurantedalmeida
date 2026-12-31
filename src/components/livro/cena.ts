import * as THREE from "three";
import { SVGLoader, type StrokeStyle } from "three/addons/loaders/SVGLoader.js";
import type { Capitulo } from "@/content/ementa";
import { COR, recortes } from "./arte";

/** Valores que o anime.js anima; a cena limita-se a lê-los em cada frame. */
export type Estado = {
  /** 0: livro fechado, de frente. 1: pousado e aberto. */
  capa: number;
  /** 0: enquadramento da abertura. 1: enquadramento da ementa. */
  vista: number;
  /** Folhas viradas (0 à direita, 1 à esquerda). */
  f0: number;
  f1: number;
  f2: number;
  /** Recortes levantados, um por capítulo. */
  p0: number;
  p1: number;
  p2: number;
  p3: number;
  entrada: number;
  giroX: number;
  giroY: number;
};

/**
 * Espaço livre para o livro, em píxeis da tela, medido a partir do texto que o rodeia.
 * null: composição larga, com enquadramento fixo ao lado do painel.
 */
export type Area = { x: number; y: number; w: number; h: number };
export type Zonas = { capa: Area; menu: Area } | null;

const L = 1.5; // largura da página
const A = 2.1; // altura da página
const MIOLO = 0.07;
const SEG = 26;

const lerp = THREE.MathUtils.lerp;
const lim = THREE.MathUtils.clamp;

function telaPagina(desenhar: (c: CanvasRenderingContext2D, w: number, h: number) => void, lado: "esq" | "dir") {
  const w = 1024;
  const h = Math.round((w * A) / L);
  const tela = document.createElement("canvas");
  tela.width = w;
  tela.height = h;
  const c = tela.getContext("2d")!;
  c.fillStyle = COR.papel;
  c.fillRect(0, 0, w, h);
  // sombra suave junto à lombada
  const g = lado === "dir" ? c.createLinearGradient(0, 0, 150, 0) : c.createLinearGradient(w, 0, w - 150, 0);
  g.addColorStop(0, "rgba(53,36,63,.26)");
  g.addColorStop(1, "rgba(53,36,63,0)");
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  desenhar(c, w, h);
  const t = new THREE.CanvasTexture(tela);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function escreverAjustado(c: CanvasRenderingContext2D, texto: string, x: number, y: number, max: number, corpo: number, fonte: string) {
  let t = corpo;
  c.font = `${t}px ${fonte}`;
  while (c.measureText(texto).width > max && t > 20) c.font = `${(t -= 2)}px ${fonte}`;
  c.fillText(texto, x, y);
}

function criarFolha(frente: THREE.Texture, verso: THREE.Texture) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array((SEG + 1) * 2 * 3);
  const uv = new Float32Array((SEG + 1) * 2 * 2);
  const idx: number[] = [];
  for (let i = 0; i <= SEG; i++) {
    uv.set([i / SEG, 1, i / SEG, 0], i * 4);
    if (i < SEG) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  geo.setIndex(idx);
  verso.wrapS = THREE.RepeatWrapping;
  verso.repeat.x = -1;
  verso.offset.x = 1;
  const mat = (map: THREE.Texture, side: THREE.Side) => new THREE.MeshStandardMaterial({ map, side, roughness: 0.95 });
  const g = new THREE.Group();
  const f = new THREE.Mesh(geo, mat(frente, THREE.FrontSide));
  const v = new THREE.Mesh(geo, mat(verso, THREE.BackSide));
  f.castShadow = f.receiveShadow = v.receiveShadow = true;
  f.frustumCulled = v.frustumCulled = false;
  g.add(f, v);

  let ultimo = -1;
  const dobrar = (t: number) => {
    if (t === ultimo) return;
    ultimo = t;
    const teta = t * Math.PI;
    const curva = Math.sin(teta) * 1.5;
    let x = 0;
    let y = 0;
    for (let i = 0; i <= SEG; i++) {
      pos.set([x, y, -A / 2, x, y, A / 2], i * 6);
      const a = lim(teta + curva * (0.45 - i / SEG), 0, Math.PI);
      x += (Math.cos(a) * L) / SEG;
      y += (Math.sin(a) * L) / SEG;
    }
    geo.attributes.position.needsUpdate = true;
    geo.computeVertexNormals();
  };
  dobrar(0);
  return { grupo: g, dobrar };
}

function criarRecorte(id: Capitulo["id"]) {
  const loader = new SVGLoader();
  const grupo = new THREE.Group();
  const materiais = new Map<string, THREE.MeshStandardMaterial>();
  const mat = (cor: string) => {
    let m = materiais.get(cor);
    if (!m) materiais.set(cor, (m = new THREE.MeshStandardMaterial({ color: cor, roughness: 0.92, side: THREE.DoubleSide })));
    return m;
  };
  const camadas = recortes[id].map(({ z, svg }) => {
    const camada = new THREE.Group();
    const dados = loader.parse(`<svg xmlns="http://www.w3.org/2000/svg">${svg}</svg>`);
    dados.paths.forEach((p, i) => {
      const estilo = p.userData!.style as StrokeStyle & { fill?: string; stroke?: string };
      const passo = i * 0.12; // cada recorte cola-se por cima do anterior
      if (estilo.fill && estilo.fill !== "none") {
        const geo = new THREE.ExtrudeGeometry(p.toShapes(), { depth: 1.6, bevelEnabled: false, curveSegments: 14 });
        const m = new THREE.Mesh(geo, mat(estilo.fill));
        m.position.z = passo;
        m.castShadow = m.receiveShadow = true;
        camada.add(m);
      }
      if (estilo.stroke && estilo.stroke !== "none") {
        for (const sub of p.subPaths) {
          const geo = SVGLoader.pointsToStroke(sub.getPoints(24), estilo);
          if (!geo) continue;
          const m = new THREE.Mesh(geo, mat(estilo.stroke));
          m.position.z = passo + 1.75;
          m.castShadow = true;
          camada.add(m);
        }
      }
    });
    camada.scale.set(0.01, -0.01, 0.01);
    const eixo = new THREE.Group();
    eixo.position.z = z;
    eixo.add(camada);
    grupo.add(eixo);
    return eixo;
  });
  const levantar = (p: number) => {
    grupo.visible = p > 0.004;
    if (!grupo.visible) return;
    camadas.forEach((eixo, i) => {
      const atraso = (i / camadas.length) * 0.35;
      const q = lim((p - atraso) / (1 - 0.35), 0, 1.2);
      eixo.rotation.x = (-Math.PI / 2) * (1 - q) * 0.985;
      eixo.scale.setScalar(lerp(0.45, 1, Math.min(q, 1)));
      eixo.visible = q > 0.01;
    });
  };
  levantar(0);
  return { grupo, levantar };
}

async function texturaMarca(cor: string) {
  const svg = (await (await fetch("/marca.svg")).text())
    .replace("currentColor", cor)
    .replace("<svg ", '<svg width="1528" height="430" ');
  const img = new Image();
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  await img.decode();
  const tela = document.createElement("canvas");
  tela.width = 1528;
  tela.height = 430;
  tela.getContext("2d")!.drawImage(img, 0, 0);
  const t = new THREE.CanvasTexture(tela);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export async function criarCena(canvas: HTMLCanvasElement, capitulos: Capitulo[], estado: Estado, fontes: { titulo: string; texto: string }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const [marca] = await Promise.all([
    texturaMarca("#E2BE7C"),
    document.fonts.load(`80px ${fontes.titulo}`, "Sobremesas ção"),
    document.fonts.load(`500 40px ${fontes.texto}`, "Sobremesas ção"),
  ]);

  const cena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(26, 1, 0.1, 60);

  cena.add(new THREE.HemisphereLight("#ffffff", "#E9DFFA", 1.45));
  const frente = new THREE.DirectionalLight("#FFFFFF", 0.95);
  frente.position.set(0.8, 1.6, 6);
  cena.add(frente);
  const sol = new THREE.DirectionalLight("#FFF6E8", 1.72);
  sol.position.set(-3.2, 6, 3.4);
  sol.castShadow = true;
  sol.shadow.mapSize.setScalar(canvas.clientWidth < 960 ? 1024 : 2048);
  sol.shadow.radius = 5;
  sol.shadow.bias = -0.0006;
  sol.shadow.normalBias = 0.012;
  Object.assign(sol.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 14 });
  cena.add(sol);

  const mesa = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ color: COR.beringela, opacity: 0.3 }));
  mesa.rotation.x = -Math.PI / 2;
  mesa.position.y = -0.04;
  mesa.receiveShadow = true;
  cena.add(mesa);

  const livro = new THREE.Group();
  cena.add(livro);

  const linho = new THREE.MeshStandardMaterial({ color: COR.beringela, roughness: 0.78 });
  const papel = new THREE.MeshStandardMaterial({ color: "#EDE6DA", roughness: 1 });
  const caixa = (w: number, h: number, d: number, m: THREE.Material) => {
    const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    o.castShadow = o.receiveShadow = true;
    return o;
  };

  const abaL = L + 0.06;
  const abaA = A + 0.12;
  const E = 0.035;

  const contracapa = caixa(abaL, E, abaA, linho);
  contracapa.position.set(abaL / 2, -E / 2, 0);
  livro.add(contracapa);
  const lombada = caixa(0.05, MIOLO + E * 2, abaA, linho);
  livro.add(lombada);

  const paginaEsq = (cap: Capitulo) =>
    telaPagina((c, w, h) => {
      c.fillStyle = COR.beringela;
      c.textAlign = "left";
      escreverAjustado(c, cap.titulo, 90, h * 0.76, w - 210, 210, fontes.titulo);
      c.fillStyle = COR.violeta;
      c.fillRect(92, h * 0.815, w - 210, 4);
    }, "esq");
  const paginaDir = (cap: Capitulo) =>
    telaPagina((c, w, h) => {
      c.textAlign = "left";
      cap.pratos.slice(0, 4).forEach((p, i) => {
        c.fillStyle = COR.beringela;
        escreverAjustado(c, p.nome, 130, h * (0.67 + i * 0.1), w - 220, 84, fontes.titulo);
      });
    }, "dir");

  const plano = (tex: THREE.Texture) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(L, A), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }));
    m.rotation.x = -Math.PI / 2;
    m.receiveShadow = true;
    return m;
  };

  // Blocos de páginas à direita e à esquerda
  const blocoDir = caixa(L, 1, A, papel);
  const blocoEsq = caixa(L, 1, A, papel);
  const topoDir = plano(paginaDir(capitulos[3]));
  livro.add(blocoDir, blocoEsq, topoDir);

  // Capa: caixa rígida que roda na lombada
  const capa = new THREE.Group();
  const placa = caixa(abaL, E, abaA, linho);
  placa.position.set(abaL / 2, E / 2, 0);
  const foil = new THREE.Mesh(
    new THREE.PlaneGeometry(1.24, 1.24 * (215 / 764)),
    new THREE.MeshStandardMaterial({ map: marca, transparent: true, roughness: 0.45, metalness: 0.1, emissive: "#5a4320", emissiveIntensity: 0.25 }),
  );
  foil.rotation.x = -Math.PI / 2;
  foil.position.set(abaL / 2, E + 0.003, -0.2);
  const filete = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(
      [[0.1, -1], [abaL - 0.09, -1], [abaL - 0.09, 1], [0.1, 1]].map(([x, z]) => new THREE.Vector3(x, E + 0.003, z * (abaA / 2 - 0.09))),
    ),
    new THREE.LineBasicMaterial({ color: "#CFA765" }),
  );
  const guarda = plano(paginaEsq(capitulos[0]));
  guarda.rotation.set(Math.PI / 2, 0, Math.PI);
  guarda.position.set(L / 2, -0.004, 0);
  capa.add(placa, foil, filete, guarda);
  livro.add(capa);

  const folhas = [0, 1, 2].map((i) => {
    const f = criarFolha(paginaDir(capitulos[i]), paginaEsq(capitulos[i + 1]));
    livro.add(f.grupo);
    return f;
  });
  const pops = capitulos.map((c) => {
    const p = criarRecorte(c.id);
    livro.add(p.grupo);
    return p;
  });

  let largura = 0;
  let altura = 0;
  const redimensionar = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h || (w === largura && h === altura)) return;
    largura = w;
    altura = h;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 760 ? 2 : 1.75));
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
  };

  const alvo = new THREE.Vector3();
  const desenhar = (tempo: number, repouso: boolean, zonas: Zonas) => {
    redimensionar();
    if (!largura) return;
    const { capa: t, vista: v } = estado;

    // --- câmara ---
    const tan = Math.tan(THREE.MathUtils.degToRad(camara.fov / 2));
    // distância a que `u` unidades da cena ocupam `px` píxeis da tela
    const distancia = (u: number, px: number) => (u * altura) / (2 * tan * Math.max(px, 40));
    const { capa: zc, menu: zm } = zonas ?? {};
    const dMenu = zm
      ? Math.max(distancia(3.35, zm.w * 0.96), distancia(2.35, zm.h))
      : Math.max(distancia(3.35, largura * 0.69), distancia(2.75, altura * 0.8));
    const dCapa = zc
      ? Math.max(distancia(2.7, zc.w * 0.9), distancia(2.85, zc.h))
      : Math.max(distancia(1.8, largura * 0.8), distancia(2.3, altura * 0.7));
    const d = lerp(dCapa, dMenu, v);
    const elev = lerp(0.5, 0.74, v) + estado.giroX;
    const az = estado.giroY;
    alvo.set(0, lerp(0.62, 0.3, v), lerp(0, 0.05, v));
    camara.position.set(
      alvo.x + d * Math.cos(elev) * Math.sin(az),
      alvo.y + d * Math.sin(elev),
      alvo.z + d * Math.cos(elev) * Math.cos(az),
    );
    camara.lookAt(alvo);
    // desloca o enquadramento para dar lugar ao texto
    const desvio = (z: Area) => [largura / 2 - (z.x + z.w / 2), altura / 2 - (z.y + z.h / 2)];
    const [cx, cy] = zc ? desvio(zc) : [-largura * 0.15, -altura * 0.03];
    const [mx, my] = zm ? desvio(zm) : [-largura * 0.15, -altura * 0.03];
    const ox = lerp(cx, mx, v);
    const oy = lerp(cy, my, v);
    camara.setViewOffset(largura, altura, ox, oy, largura, altura);

    // --- livro ---
    const flutua = repouso ? 0 : Math.sin(tempo * 0.0011) * 0.02 * (1 - v);
    const tilt = 1 - lim(t * 1.5, 0, 1);
    const suave = tilt * tilt * (3 - 2 * tilt);
    livro.rotation.set(suave * 0.86, suave * -0.38, 0);
    livro.position.set((-L / 2) * (1 - lim(t * 1.3, 0, 1)), suave * 0.78 + flutua - (1 - estado.entrada) * 2.6, 0);

    const viradas = [estado.f0, estado.f1, estado.f2];
    const levantados = [estado.p0, estado.p1, estado.p2, estado.p3];
    const virado = t * 0.5 + estado.f0 + estado.f1 + estado.f2;
    const hDir = MIOLO * (1 - (virado / 3.5) * 0.7);
    const hEsq = MIOLO * (virado / 3.5) * 0.7 * lim((t - 0.9) * 10, 0, 1) + 0.0005;
    blocoDir.scale.y = hDir;
    blocoDir.position.set(L / 2, hDir / 2, 0);
    topoDir.position.set(L / 2, hDir + 0.001, 0);
    const temEsq = estado.f0 > 0.9;
    blocoEsq.visible = temEsq;
    blocoEsq.scale.y = hEsq;
    blocoEsq.position.set(-L / 2, hEsq / 2, 0);

    capa.position.y = lerp(MIOLO + 0.012, 0.002, t);
    capa.rotation.z = t * Math.PI;
    lombada.scale.y = lerp(1, 0.3, t);
    lombada.position.set(-0.02 * (1 - t), lerp(MIOLO / 2, -E * 0.6, t), 0);

    folhas.forEach((f, i) => {
      const k = viradas[i];
      f.dobrar(lim(k, 0, 1));
      f.grupo.position.y = lerp(hDir + (3 - i) * 0.0025, hEsq + 0.008 + (i + 1) * 0.0025, k);
    });
    pops.forEach((p, i) => {
      p.levantar(levantados[i]);
      p.grupo.position.y = Math.max(hDir, hEsq) + 0.012;
    });

    renderer.render(cena, camara);
  };

  return {
    desenhar,
    destruir() {
      cena.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Line) {
          o.geometry.dispose();
          for (const m of [o.material].flat() as THREE.MeshStandardMaterial[]) {
            m.map?.dispose();
            m.dispose();
          }
        }
      });
      renderer.dispose();
    },
  };
}
