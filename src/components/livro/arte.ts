/**
 * Recortes de papel do livro pop-up, desenhados em SVG.
 * Origem (0,0) no centro da lombada, ao nível da página; y negativo é para cima.
 * Cada camada é um plano de papel que se levanta quando o livro abre.
 */
export type Camada = { z: number; svg: string };

export const COR = {
  papel: "#FCFAF6",
  lilas: "#D2C2F2",
  violeta: "#8E74BD",
  beringela: "#35243F",
  areia: "#CEBFA5",
  ouro: "#CC9F52",
  barro: "#A9573A",
  oliva: "#737C3E",
  folha: "#4F5A2F",
  creme: "#EFE3CC",
} as const;

const f = (d: string, cor: string) => `<path d="${d}" fill="${cor}"/>`;
const s = (d: string, cor: string, w: number) =>
  `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const n = (v: number) => v.toFixed(1);

const elipse = (x: number, y: number, rx: number, ry: number, cor: string) =>
  f(`M${n(x - rx)} ${n(y)}A${rx} ${ry} 0 1 1 ${n(x + rx)} ${n(y)}A${rx} ${ry} 0 1 1 ${n(x - rx)} ${n(y)}Z`, cor);

function folha(x: number, y: number, graus: number, l: number, w: number, cor: string) {
  const a = (graus * Math.PI) / 180;
  const p = (u: number, v: number) =>
    `${n(x + Math.cos(a) * u - Math.sin(a) * v)} ${n(y + Math.sin(a) * u + Math.cos(a) * v)}`;
  return f(`M${p(0, 0)}C${p(l * 0.3, -w)} ${p(l * 0.75, -w * 0.8)} ${p(l, 0)}C${p(l * 0.75, w * 0.8)} ${p(l * 0.3, w)} ${p(0, 0)}Z`, cor);
}

/** Ramo de oliveira ao longo de um arco de circunferência. */
function ramo(cx: number, cy: number, r: number, de: number, ate: number, passos: number, l: number) {
  const pt = (g: number) => [cx + r * Math.cos((g * Math.PI) / 180), cy + r * Math.sin((g * Math.PI) / 180)];
  const [x0, y0] = pt(de);
  const [x1, y1] = pt(ate);
  const sentido = ate > de ? 1 : 0;
  let out = s(`M${n(x0)} ${n(y0)}A${r} ${r} 0 0 ${sentido} ${n(x1)} ${n(y1)}`, COR.folha, 2.4);
  for (let i = 1; i <= passos; i++) {
    const g = de + ((ate - de) * i) / passos;
    const [x, y] = pt(g);
    const tangente = g + (sentido ? 90 : -90);
    out += folha(x, y, tangente - 42, l, l * 0.2, i % 2 ? COR.oliva : COR.folha);
    out += folha(x, y, tangente + 42, l * 0.92, l * 0.2, i % 2 ? COR.folha : COR.oliva);
    if (i % 3 === 1) {
      const lado = r - 9;
      const a = (g * Math.PI) / 180;
      out += elipse(cx + lado * Math.cos(a), cy + lado * Math.sin(a), 5, 6.4, COR.beringela);
    }
  }
  return out;
}

/** Faixa de ondas em escama, como papel recortado. */
function ondas(xa: number, xb: number, topo: number, passo: number, alt: number, cor: string) {
  let d = `M${xa} 0L${xa} ${topo}`;
  for (let x = xa; x < xb - 0.1; x += passo) d += `Q${n(x + passo / 2)} ${topo - alt * 2} ${n(x + passo)} ${topo}`;
  return f(`${d}L${xb} 0Z`, cor);
}
function cristas(xa: number, xb: number, topo: number, passo: number, alt: number, cor: string) {
  let o = "";
  for (let x = xa; x < xb - 0.1; x += passo)
    o += s(`M${n(x + 4)} ${topo + 9}Q${n(x + passo / 2)} ${n(topo + 10 - alt * 2)} ${n(x + passo - 4)} ${topo + 9}`, cor, 1.6);
  return o;
}

const vapor = (x: number, y: number, h: number, cor: string) =>
  s(`M${x} ${y}C${x - 14} ${y - h * 0.3} ${x + 14} ${y - h * 0.45} ${x} ${y - h * 0.7}C${x - 8} ${y - h * 0.86} ${x} ${y - h} ${x + 7} ${y - h * 0.95}`, cor, 4.4);

const limao = (x: number, y: number, r: number) => {
  let o = elipse(x, y, r, r, COR.ouro) + elipse(x, y, r * 0.86, r * 0.86, COR.papel);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const b = a + (Math.PI * 2) / 8;
    const q = (g: number, k: number) => `${n(x + Math.cos(g) * r * k)} ${n(y + Math.sin(g) * r * k)}`;
    o += f(`M${q((a + b) / 2, 0.12)}L${q(a + 0.09, 0.76)}Q${q((a + b) / 2, 0.86)} ${q(b - 0.09, 0.76)}Z`, "#E3BD62");
  }
  return o;
};

/** Sardinha: corpo arqueado com escamas recortadas. */
function sardinha() {
  let o = "";
  o += f("M66 -62C84 -78 98 -100 116 -106C110 -90 110 -78 122 -62C104 -58 86 -52 70 -46Z", COR.violeta);
  o += f("M-18 -103C-4 -126 22 -128 38 -118C32 -108 28 -100 26 -92Z", COR.violeta);
  o += f("M-117 -52C-97 -67 -68 -80 -30 -84C14 -88 52 -76 83 -58C60 -42 24 -28 -22 -28C-62 -28 -98 -36 -118 -52Z", COR.lilas);
  o += f("M-118 -52C-96 -98 -44 -116 6 -106C40 -99 62 -78 84 -58C52 -72 14 -84 -30 -80C-68 -76 -98 -64 -118 -52Z", COR.beringela);
  for (let l = 0; l < 3; l++)
    for (let i = 0; i < 8 - l; i++) {
      const x = -48 + i * 14 + l * 7;
      const y = -70 + l * 11 + Math.pow((x - 5) / 60, 2) * 5;
      o += s(`M${n(x)} ${n(y - 5)}Q${n(x + 10)} ${n(y)} ${n(x)} ${n(y + 6)}`, l % 2 ? COR.papel : COR.violeta, 2);
    }
  o += s("M-70 -84C-58 -70 -58 -50 -72 -36", COR.papel, 3);
  o += elipse(-90, -62, 6.4, 6.4, COR.papel) + elipse(-90, -62, 3, 3, COR.beringela);
  o += f("M-46 -50C-36 -44 -26 -38 -20 -26C-34 -26 -46 -34 -52 -44Z", COR.violeta);
  return o;
}

function forno() {
  let o = f("M-108 0L-108 -52C-108 -112 -62 -140 0 -140C62 -140 108 -112 108 -52L108 0Z", COR.areia);
  for (let i = 0; i < 11; i++) {
    const g = Math.PI + ((i + 0.5) / 11) * Math.PI;
    const p = (r: number, k: number) => `${n(Math.cos(g + k) * r)} ${n(-46 + Math.sin(g + k) * r * 0.9)}`;
    o += f(`M${p(76, -0.115)}L${p(97, -0.115)}L${p(97, 0.115)}L${p(76, 0.115)}Z`, i % 2 ? COR.barro : "#BF7350");
  }
  o += f("M-72 0L-72 -46C-72 -90 -40 -112 0 -112C40 -112 72 -90 72 -46L72 0Z", COR.beringela);
  return o;
}

const chama = (x: number, h: number, w: number, cor: string) =>
  f(`M${x - w} 0C${x - w * 1.3} ${-h * 0.35} ${x - w * 0.2} ${-h * 0.5} ${x - w * 0.1} ${-h}C${x + w * 0.7} ${-h * 0.7} ${x + w * 0.5} ${-h * 0.5} ${x + w * 0.8} ${-h * 0.42}C${x + w * 1.4} ${-h * 0.25} ${x + w} 0 ${x + w * 0.8} 0Z`, cor);

function alecrim(x: number, y: number, graus: number, l: number) {
  const a = (graus * Math.PI) / 180;
  let o = s(`M${x} ${y}L${n(x + Math.cos(a) * l)} ${n(y + Math.sin(a) * l)}`, COR.folha, 2);
  for (let i = 1; i < 9; i++) {
    const px = x + (Math.cos(a) * l * i) / 9;
    const py = y + (Math.sin(a) * l * i) / 9;
    o += folha(px, py, graus - 48, 13, 2.2, COR.oliva) + folha(px, py, graus + 48, 13, 2.2, COR.folha);
  }
  return o;
}

function naperon() {
  const r = 104;
  let d = "";
  const k = 15;
  for (let i = 0; i <= k; i++) {
    const a = Math.PI + (i / k) * Math.PI;
    const x = Math.cos(a) * r;
    const y = -8 + Math.sin(a) * r;
    if (!i) d += `M${n(x)} 0L${n(x)} ${n(y)}`;
    else d += `A11.4 11.4 0 0 1 ${n(x)} ${n(y)}`;
  }
  let furos = "";
  const furo = (x: number, y: number, q: number) =>
    `M${n(x - q)} ${n(y)}A${q} ${q} 0 1 0 ${n(x + q)} ${n(y)}A${q} ${q} 0 1 0 ${n(x - q)} ${n(y)}Z`;
  for (let i = 0; i < k; i++) {
    const a = Math.PI + ((i + 0.5) / k) * Math.PI;
    furos += furo(Math.cos(a) * 101, -8 + Math.sin(a) * 101, 4);
    if (i % 2 === 0) furos += furo(Math.cos(a) * 82, -8 + Math.sin(a) * 82, 6);
  }
  return `<path d="${d}L${r} 0Z${furos}" fill="${COR.papel}" fill-rule="evenodd"/>` + s(`M-68 -8A68 68 0 0 1 68 -8`, COR.violeta, 1.8);
}

export const recortes: Record<"entradas" | "peixe" | "carne" | "sobremesas", Camada[]> = {
  entradas: [
    { z: -0.82, svg: ramo(0, -10, 112, 184, 268, 9, 27) + ramo(0, -10, 112, -4, -88, 9, 27) },
    { z: -0.6, svg: vapor(-22, -66, 56, COR.lilas) + vapor(4, -68, 66, COR.violeta) + vapor(30, -66, 52, COR.lilas) },
    {
      z: -0.4,
      svg:
        elipse(0, -62, 62, 13, COR.areia) +
        elipse(0, -62, 55, 9.5, COR.oliva) +
        elipse(-20, -63, 10, 3.6, COR.barro) + elipse(16, -60, 11, 3.8, COR.barro) + elipse(2, -66, 8, 2.6, COR.folha),
    },
    {
      z: -0.34,
      svg:
        f("M-62 -61C-52 -50 -28 -47 0 -47C28 -47 52 -50 62 -61C62 -24 40 -8 24 -6L24 0L-24 0L-24 -6C-40 -8 -62 -24 -62 -61Z", COR.papel) +
        s("M-57 -40C-40 -31 -20 -29 0 -29C20 -29 40 -31 57 -40", COR.violeta, 5) +
        s("M-49 -26C-34 -19 -18 -17 0 -17C18 -17 34 -19 49 -26", COR.beringela, 1.8),
    },
    {
      z: -0.06,
      svg:
        f("M34 0C24 -8 26 -38 62 -42C98 -46 122 -28 120 -8C119 -2 116 0 112 0Z", COR.ouro) +
        f("M50 -32C56 -30 62 -22 62 -14C56 -20 50 -24 46 -24ZM70 -37C77 -34 82 -25 82 -16C76 -24 70 -28 65 -29ZM90 -35C97 -32 102 -24 102 -15C96 -22 90 -26 85 -27Z", COR.creme) +
        elipse(-72, -10, 10, 10, COR.beringela) + elipse(-94, -9, 9, 9, COR.oliva) + elipse(-83, -24, 9, 9, COR.folha) + elipse(-112, -8, 8, 8, COR.beringela) +
        elipse(-75, -13, 2.4, 2.4, COR.violeta) + elipse(-115, -11, 2, 2, COR.violeta),
    },
  ],
  peixe: [
    { z: -0.84, svg: ondas(-126, 126, -40, 42, 13, COR.areia) + cristas(-126, 126, -40, 42, 13, COR.papel) },
    { z: -0.6, svg: `<g transform="translate(0,-14)">${sardinha()}</g>` },
    { z: -0.36, svg: ondas(-120, 120, -26, 30, 9, COR.violeta) + cristas(-120, 120, -26, 30, 9, COR.lilas) },
    { z: -0.16, svg: limao(76, -24, 23) + limao(42, -15, 14) },
    { z: 0.02, svg: ondas(-108, 108, -12, 24, 6, COR.papel) + cristas(-108, 108, -12, 24, 6, COR.violeta) },
  ],
  carne: [
    { z: -0.84, svg: forno() },
    { z: -0.7, svg: chama(-38, 88, 19, COR.barro) + chama(2, 108, 25, COR.barro) + chama(42, 84, 17, COR.barro) },
    { z: -0.62, svg: chama(-37, 74, 11, COR.ouro) + chama(3, 92, 15, COR.ouro) + chama(42, 70, 10, COR.ouro) },
    {
      z: -0.34,
      svg:
        f("M64 -52C78 -62 88 -72 98 -74C100 -84 112 -84 112 -75C122 -74 121 -62 111 -63C102 -56 88 -44 74 -36Z", COR.creme) +
        f("M-70 -18C-84 -52 -48 -78 -4 -76C40 -74 74 -58 78 -36C80 -24 74 -16 66 -14L-62 -14Z", "#8C4229") +
        s("M-52 -44C-40 -58 -22 -64 -4 -64M-34 -34C-20 -46 2 -52 24 -50M-6 -26C10 -36 32 -38 52 -34", "#D08A5C", 3.6),
    },
    {
      z: -0.2,
      svg:
        elipse(-72, -28, 17, 13, COR.ouro) + elipse(-44, -31, 15, 12, "#E3BD62") + elipse(-14, -28, 16, 12, COR.ouro) + elipse(18, -30, 15, 12, "#E3BD62") + elipse(48, -28, 16, 12, COR.ouro) + elipse(76, -28, 14, 11, "#E3BD62"),
    },
    {
      z: -0.1,
      svg:
        f("M-112 -30L112 -30L112 -22L102 -20C98 -6 90 0 80 0L-80 0C-90 0 -98 -6 -102 -20L-112 -22Z", COR.barro) +
        s("M-94 -13L94 -13", COR.creme, 2.4),
    },
    { z: 0.06, svg: alecrim(-104, -2, -28, 62) + alecrim(104, -2, -152, 52) },
  ],
  sobremesas: [
    { z: -0.82, svg: naperon() },
    {
      z: -0.42,
      svg:
        `<g transform="translate(0,8)">` +
        f("M-50 -40L-40 -88C-37 -100 -26 -104 0 -104C26 -104 37 -100 40 -88L50 -40Z", COR.ouro) +
        s("M-24 -80L-29 -44M0 -78L0 -44M24 -80L29 -44", "#E3BD62", 4) +
        f("M-45 -72C-43 -84 -41 -92 -38 -96C-32 -104 -18 -106 0 -106C18 -106 32 -104 38 -96C41 -92 43 -84 45 -72C44 -62 36 -62 34 -72C32 -80 26 -80 24 -72C22 -56 12 -56 10 -70C8 -78 2 -78 0 -72C-3 -62 -13 -62 -15 -72C-17 -79 -23 -79 -26 -70C-29 -58 -43 -58 -45 -72Z", "#7A3A1E") +
        "</g>",
    },
    {
      z: -0.36,
      svg:
        f("M-78 -42L78 -42C76 -32 60 -28 12 -27L12 -14C14 -6 26 -3 38 0L-38 0C-26 -3 -14 -6 -12 -14L-12 -27C-60 -28 -76 -32 -78 -42Z", COR.violeta) +
        s("M-66 -36L66 -36", COR.lilas, 2),
    },
    {
      z: -0.06,
      svg:
        s("M-100 -12C-98 -36 -84 -48 -70 -52M-78 -11C-80 -32 -76 -44 -70 -52", COR.folha, 2.4) +
        folha(-70, -52, -20, 24, 6, COR.oliva) +
        elipse(-101, -11, 11, 11, COR.barro) + elipse(-78, -10, 10, 10, "#8C2F2A") + elipse(-105, -15, 2.6, 2.6, COR.creme) + elipse(-81, -14, 2.4, 2.4, COR.creme) +
        `<g transform="translate(80,-7) rotate(-9)">${f("M-34 -5L34 -5C38 -5 38 5 34 5L-34 5C-38 5 -38 -5 -34 -5Z", COR.barro)}${s("M-32 0L32 0", "#7A3A1E", 1.8)}</g>`,
    },
  ],
};

export const ramoDecorativo = ramo(0, 0, 150, 190, 262, 10, 34);

/* ---------- Cenas da página (fora do livro) ---------- */

/** Uma cena é uma lista de planos de papel, do fundo para a frente. */
export type Cena = { caixa: string; planos: string[] };

const em = (x: number, y: number, k: number, svg: string) => `<g transform="translate(${x},${y}) scale(${k})">${svg}</g>`;
const juntar = (id: keyof typeof recortes, de = 0, ate = 99) => recortes[id].slice(de, ate).map((c) => c.svg).join("");

const cadeira = (x: number, y: number, k: number) =>
  em(x, y, k,
    f("M-48 0L-48 -120C-48 -158 -28 -172 0 -172C28 -172 48 -158 48 -120L48 0L36 0L36 -118C36 -148 22 -160 0 -160C-22 -160 -36 -148 -36 -118L-36 0Z", COR.beringela) +
    s("M-18 -156L-18 -44M0 -160L0 -44M18 -156L18 -44", COR.beringela, 5) + s("M-42 -44L42 -44", COR.beringela, 9));

const garrafa = (x: number, y: number, k: number) =>
  em(x, y, k,
    f("M-22 0L-22 -96C-22 -116 -8 -118 -8 -136L-8 -178L8 -178L8 -136C8 -118 22 -116 22 -96L22 0Z", COR.folha) +
    f("M-9.5 -182L9.5 -182L9.5 -156L-9.5 -156Z", COR.beringela) + f("M-22 -84L22 -84L22 -28L-22 -28Z", COR.papel) + s("M-13 -64L13 -64M-13 -54L13 -54M-13 -44L4 -44", COR.violeta, 2.4));

const copo = (x: number, y: number, k: number) =>
  em(x, y, k,
    f("M-24 -112C-26 -76 -16 -62 0 -60C16 -62 26 -76 24 -112Z", COR.papel) + f("M-25 -90C-23 -72 -14 -62 0 -60C14 -62 23 -72 25 -90Z", "#7B2F45") +
    f("M-2.5 -62L2.5 -62L2.5 -6C8 -5 16 -4 18 0L-18 0C-16 -4 -8 -5 -2.5 -6Z", COR.papel));

const vela = (x: number, y: number, k: number) =>
  em(x, y, k, f("M-7 -14L-7 -120L7 -120L7 -14Z", COR.papel) + f("M0 -158C10 -142 9 -128 0 -124C-9 -128 -10 -142 0 -158Z", COR.ouro) + f("M-26 -14L26 -14L20 0L-20 0Z", COR.ouro));

/** Toalha com barra de renda, de lado a lado. */
function toalha(largura: number, topo: number, base: number) {
  let d = `M0 ${topo}L${largura} ${topo}L${largura} ${base}`;
  const passo = 48;
  for (let x = largura; x > 0; x -= passo) d += `A24 24 0 0 1 ${x - passo} ${base}`;
  let furos = "";
  for (let x = passo / 2; x < largura; x += passo)
    furos += `M${x - 7} ${base + 2}A7 7 0 1 0 ${x + 7} ${base + 2}A7 7 0 1 0 ${x - 7} ${base + 2}Z`;
  return `<path d="${d}Z${furos}" fill="${COR.papel}" fill-rule="evenodd"/>` + s(`M0 ${base - 30}L${largura} ${base - 30}`, COR.violeta, 4) + s(`M0 ${base - 20}L${largura} ${base - 20}`, COR.violeta, 1.6);
}

const travessa = f("M-150 -22L150 -22C144 -6 120 0 96 0L-96 0C-120 0 -144 -6 -150 -22Z", COR.ouro);

export const mesaPosta: Cena = {
  caixa: "0 0 1440 440",
  planos: [
    em(400, 330, 1.75, ramo(0, -10, 112, 184, 262, 9, 25)) + em(1040, 330, 1.75, ramo(0, -10, 112, -4, -82, 9, 25)),
    cadeira(130, 340, 1.15) + cadeira(560, 340, 1.15) + cadeira(880, 340, 1.15) + cadeira(1310, 340, 1.15),
    garrafa(505, 304, 1.05) + vela(935, 304, 1) + copo(1178, 304, 1) + copo(228, 304, 1) + vela(60, 304, 0.9) + garrafa(1385, 304, 0.95),
    em(720, 304, 1.42, juntar("entradas", 1, 4)) + em(380, 282, 0.92, sardinha()) + em(380, 304, 1, travessa) + em(1060, 304, 1.25, juntar("sobremesas", 1, 3)),
    em(596, 306, 0.95, `<g transform="translate(78,0)">${elipse(-72, -10, 10, 10, COR.beringela)}${elipse(-94, -9, 9, 9, COR.oliva)}${elipse(-83, -24, 9, 9, COR.folha)}</g>`) +
      em(150, 306, 1, f("M-44 0C-54 -8 -52 -38 -16 -42C20 -46 44 -28 42 -8C41 -2 38 0 34 0Z", COR.ouro) + f("M-28 -32C-22 -30 -16 -22 -16 -14C-22 -20 -28 -24 -32 -24ZM-8 -37C-1 -34 4 -25 4 -16C-2 -24 -8 -28 -13 -29ZM12 -35C19 -32 24 -24 24 -15C18 -22 12 -26 7 -27Z", COR.creme)) +
      em(1270, 306, 1.1, limao(0, -23, 23) + limao(-34, -14, 14)),
    toalha(1440, 300, 408),
  ],
};

const janela =
  f("M-92 0L-92 -150C-92 -214 -48 -244 0 -244C48 -244 92 -214 92 -150L92 0Z", COR.papel) +
  f("M-78 -12L-78 -150C-78 -204 -42 -230 0 -230C42 -230 78 -204 78 -150L78 -12Z", COR.areia) +
  em(-10, -10, 0.92, ramo(0, 40, 120, 200, 262, 6, 30)) +
  s("M0 -230L0 -12M-78 -130L78 -130", COR.papel, 9);

const candeeiro = (x: number, h: number) =>
  s(`M${x} 0L${x} ${h}`, COR.beringela, 3) + elipse(x, h + 44, 11, 11, COR.ouro) + f(`M${x - 13} ${h}L${x + 13} ${h}C${x + 40} ${h + 8} ${x + 52} ${h + 26} ${x + 54} ${h + 42}L${x - 54} ${h + 42}C${x - 52} ${h + 26} ${x - 40} ${h + 8} ${x - 13} ${h}Z`, COR.violeta);

export const cenasEspaco: Record<"sala" | "cozinha" | "mesa", Cena> = {
  sala: {
    caixa: "0 0 800 560",
    planos: [
      em(215, 330, 1.05, janela) + em(585, 330, 1.05, janela),
      candeeiro(400, 100),
      cadeira(190, 512, 1.35) + cadeira(610, 512, 1.35),
      copo(300, 352, 0.85) + copo(500, 352, 0.85) + garrafa(400, 352, 0.85),
      f("M232 350L568 350L596 560L204 560Z", COR.papel) + s("M221 432L579 432", COR.violeta, 4) + s("M219 444L581 444", COR.violeta, 1.6),
    ],
  },
  cozinha: { caixa: "-150 -178 300 222", planos: recortes.carne.map((c, i) => em(0, i * 4, 1, c.svg)) },
  mesa: { caixa: "-150 -160 300 222", planos: recortes.entradas.map((c, i) => em(0, i * 7, 1, c.svg)) },
};
