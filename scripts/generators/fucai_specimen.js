/**
 * fucai_specimen.js — Muestrario visual del Sistema de Diseño FUCAI.
 * =============================================================================
 * Genera dist/specimen.html: una página autocontenida que muestra la marca
 * (paleta con contraste calculado, rampas, tipografía, botones, tabla, espaciado)
 * leyendo TODO desde 03_tokens/tokens.json vía lib/tokens. Sin valores quemados.
 *
 * Uso:  npm run specimen   →  abre dist/specimen.html en el navegador.
 * Sirve como QA visual: si un token cambia, el specimen cambia con él.
 * =============================================================================
 */
const fs = require("fs");
const path = require("path");
const T = require("../lib/tokens.js");

const ROOT = path.join(__dirname, "..", "..");
const OUT_DIR = path.join(ROOT, "dist");
const OUT = path.join(OUT_DIR, "specimen.html");

const hex = (p) => String(T.raw(p)).toUpperCase();
const pt = (p) => T.raw(p).value;

/* --- contraste WCAG (misma fórmula que build-skill.js) --- */
function relLum(h) {
  const s = String(h).replace("#", "");
  const ch = [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}
const contrast = (a, b) => {
  const la = relLum(a), lb = relLum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
};
const ratio = (a, b) => (Math.round(contrast(a, b) * 10) / 10) + ":1";

/* --- datos desde tokens --- */
const paleta = [
  ["color.naranja", "Naranja FUCAI — primario"],
  ["color.arena", "Arena — calidez"],
  ["color.verde", "Verde Amazónico — SOLO territorio"],
  ["color.blanco", "Blanco — fondo"],
  ["color.negro", "Negro — texto"],
  ["color.naranja-oscuro", "Naranja oscuro — hover de acciones"],
  ["color.durazno", "Durazno — solo fondo suave"],
  ["color.arena-claro", "Arena claro — filas/cajas"],
  ["color.verde-claro", "Verde claro — solo fondo de badges"],
  ["color.gris-texto", "Gris texto — captions"],
];
const rampas = ["naranja", "verde", "neutral"].map((n) => [n,
  [1, 2, 3, 4, 5, 6, 7].map((i) => String(T.raw("dataviz.ramp." + n + "." + i)).toUpperCase())]);
const spaces = ["xs", "sm", "md", "lg", "xl", "2xl", "3xl"];

/* --- estados: forma + palabra + color, nunca solo color ------------------
 * El exito NO es verde: el verde es exclusivo de territorio (Manual v1.1) y en
 * las apps de FUCAI ambas cosas conviven. Ver 02_identidad-visual/color.md.
 */
const estados = [
  ["success",   "&#10003;", "Aprobado"],
  ["pending",   "&#9203;",  "Pendiente"],
  ["attention", "&#9650;",  "Revisar"],
  ["critical",  "&#10005;", "Rechazado"],
];

/* --- tema oscuro: el specimen es su primer consumidor programático --------
 * Hasta ahora ningún script leía 03_tokens/temas/*.json: solo los validaba
 * [B3]. Aquí el modo oscuro se renderiza DESDE el tema, así que un cambio en
 * oscuro.json se ve en la página, igual que pasa con los tokens base.
 */
const DARK = JSON.parse(fs.readFileSync(
  path.join(ROOT, "03_tokens", "temas", "oscuro.json"), "utf8"));
const dk = (g, k) => String(DARK[g][k].$value).toUpperCase();

// Ventana de pasos utilizables como serie (misma regla que [B8] en build-skill.js):
// >= 3:1 contra la superficie del tema, >= 1.25:1 contra el paso anterior, y
// nunca el negro.
const SERIES_MIN_CONTRAST = 3.0, SERIES_MIN_STEP = 1.25;
function seriesWindow(hexes, surface) {
  const black = hex("color.negro");
  const ok = (h) => h.toUpperCase() !== black && contrast(h, surface) >= SERIES_MIN_CONTRAST;
  let start = -1;
  for (let i = 0; i < hexes.length; i++) if (ok(hexes[i])) { start = i; break; }
  if (start < 0) return null;
  let end = start;
  while (end + 1 < hexes.length && ok(hexes[end + 1]) &&
         contrast(hexes[end], hexes[end + 1]) >= SERIES_MIN_STEP) end++;
  return { start: start + 1, end: end + 1 };
}
const DARK_PAGE = dk("surface", "page");
const ventanas = Object.fromEntries(rampas.map(([n, cells]) => [n, {
  claro: seriesWindow(cells, hex("color.blanco")),
  oscuro: seriesWindow(cells, DARK_PAGE),
}]));
const vTxt = (w) => (w ? "pasos " + w.start + "\u2013" + w.end : "ninguno");

// Fila de rampa con la ventana de serie marcada para un tema dado.
const rampRowTheme = (n, cells, w) => `<div class="ramp"><span class="rlabel">${n}</span>${cells
  .map((c, i) => {
    const inWin = w && i + 1 >= w.start && i + 1 <= w.end;
    return `<span class="cell${inWin ? " serie" : ""}" style="background:${c}" title="${c} \u2014 paso ${i + 1}${inWin ? " (serie)" : " (solo relleno)"}"></span>`;
  }).join("")}<span class="rwin">${vTxt(w)}</span></div>`;

const N = hex("color.naranja"), NO = hex("color.naranja-oscuro"), A = hex("color.arena"),
  AC = hex("color.arena-claro"), V = hex("color.verde"), B = hex("color.blanco"),
  K = hex("color.negro"), GT = hex("color.gris-texto"), GB = hex("color.gris-borde"),
  GL = hex("color.gris-linea");

const swatch = ([tok, label]) => {
  const h = hex(tok);
  const dark = relLum(h) < 0.4;
  return `<div class="sw" style="background:${h};color:${dark ? B : K};border:1px solid ${GL}">
    <strong>${h}</strong><span>${tok}</span><em>${label}</em>
    <small>vs blanco ${ratio(h, B)} · vs negro ${ratio(h, K)}</small></div>`;
};
const rampRow = ([n, cells]) => `<div class="ramp"><span class="rlabel">${n}</span>${cells
  .map((c) => `<span class="cell" style="background:${c}" title="${c}"></span>`).join("")}</div>`;
const spaceRow = spaces.map((s) => {
  const v = pt("space." + s);
  return `<div class="sp"><code>space.${s}</code><span style="width:${v * 2}px"></span><small>${v} pt</small></div>`;
}).join("");

const html = `<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>FUCAI — Specimen del sistema de diseño</title>
<style>
  /* Generado desde 03_tokens/tokens.json — NO editar a mano. */
  :root { --naranja:${N}; --arena:${A}; --verde:${V}; }
  * { box-sizing: border-box; }
  body { margin:0; padding:48px; background:${B}; color:${K};
    font-family: Calibri, Carlito, Arial, sans-serif; line-height:1.3; max-width:960px; }
  h1,h2 { font-family:'Space Grotesk','Arial Black',sans-serif; color:${N}; letter-spacing:-0.02em; }
  h1 { font-size:28pt; margin:0 0 8pt; } h2 { font-size:16pt; margin:32pt 0 12pt; }
  .pilar { font-style:italic; color:${GT}; margin:0 0 24pt; }
  .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(170px,1fr)); gap:8px; }
  .sw { padding:12px; border-radius:4px; min-height:110px; display:flex; flex-direction:column; gap:2px; }
  .sw span,.sw em,.sw small { font-size:10px; } .sw strong { font-size:13px; }
  .ramp { display:flex; align-items:center; gap:2px; margin:4px 0; }
  .rlabel { width:70px; font-size:11px; color:${GT}; }
  .cell { flex:1; height:28px; border:1px solid ${GL}; }
  .btn { display:inline-block; padding:8px 20px; border-radius:4px; font-weight:bold;
    background:${N}; color:${B}; border:none; cursor:pointer; margin-right:8px;
    transition: background 150ms cubic-bezier(0.2,0,0,1); font-size:14px; }
  .btn:hover { background:${NO}; }
  .btn.sec { background:transparent; color:${N}; border:2px solid ${N}; }
  /* Anillo de foco desde focus.ring.* — negro, no naranja: ver 06_accesibilidad/ */
  :focus-visible { outline: ${T.raw("focus.ring.width").value}px ${T.raw("focus.ring.style")} ${hex("focus.ring.color")};
    outline-offset: ${T.raw("focus.ring.offset").value}px; }
  .dark :focus-visible { outline-color: ${dk("text", "onColor")}; }
  .btn.sec:hover { color:${NO}; border-color:${NO}; background:transparent; }
  .softbox { background:${hex("color.durazno")}; color:${K}; padding:12px; border-radius:4px; font-size:13px; }
  table { border-collapse:collapse; width:100%; font-size:13px; }
  th { background:${N}; color:${B}; text-align:left; padding:8px; }
  td { padding:8px; border-bottom:1px solid ${GL}; }
  tr:nth-child(even) td { background:${AC}; }
  .banda { background:${A}; padding:16px; border-radius:0; margin-top:8px; }
  .banda em { color:${GT}; }
  .sp { display:flex; align-items:center; gap:8px; margin:2px 0; }
  .sp span { display:inline-block; height:12px; background:${N}; }
  .sp code,.sp small { font-size:11px; color:${GT}; width:80px; }
  .verde-note { color:${V}; font-weight:bold; }
  .cell.serie { outline:2px solid ${K}; outline-offset:-2px; }
  .rwin { font-size:10px; color:${GT}; width:84px; text-align:right; }
  .estados { display:flex; flex-wrap:wrap; gap:24px; margin:8px 0 4px; }
  .est { display:flex; align-items:center; gap:8px; font-size:14px; }
  .est i { font-style:normal; font-size:18px; line-height:1; }
  .est code { font-size:10px; color:${GT}; }
  .dark { background:${DARK_PAGE}; color:${dk("text", "body")}; padding:24px; margin-top:12px;
    border-radius:${T.raw("radius.container").value}px; }
  .dark h3 { font-family:'Space Grotesk','Arial Black',sans-serif; color:${dk("text", "heading")};
    margin:0 0 12px; font-size:14pt; letter-spacing:-0.02em; }
  .dark .ramp .rlabel, .dark .rwin { color:${dk("text", "caption")}; }
  .dark .cell.serie { outline-color:${dk("text", "body")}; }
  .dark .btn { background:${dk("accent", "hover")}; color:${K}; }
  .dark small { color:${dk("text", "footer")}; }
  footer { margin-top:48px; border-top:3px solid ${N}; padding-top:8px; font-size:11px; color:${GB}; font-style:italic; }
</style></head><body>
<h1>Sistema de Diseño FUCAI</h1>
<p class="pilar">Nuestro centro es la periferia</p>
<p>Muestrario generado desde <code>03_tokens/tokens.json</code> (v${(T.meta || {}).version || "?"}).
Si un token cambia, esta página cambia. Regenerar: <code>npm run specimen</code>.</p>

<h2>Paleta y contraste</h2>
<div class="grid">${paleta.map(swatch).join("\n")}</div>

<h2>Rampas de visualización de datos</h2>
<p>El recuadro marca los pasos que pueden llevar una <strong>serie</strong> sobre esta
superficie: ≥ 3:1 contra el fondo, ≥ 1.25:1 contra el paso anterior, y nunca el negro.
Los demás pasos son rellenos. Ver <code>02_identidad-visual/color.md</code>.</p>
${rampas.map(([n, cells]) => rampRowTheme(n, cells, ventanas[n].claro)).join("\n")}
<p class="verde-note">La rampa verde es exclusiva de territorio/naturaleza.</p>

<h2>Modo oscuro (tema <code>03_tokens/temas/oscuro.json</code>)</h2>
<p>Renderizado desde el archivo de tema, no desde valores escritos aquí: si
<code>oscuro.json</code> cambia, este bloque cambia. <strong>Las rampas son las mismas</strong>
—ningún hex nuevo—; lo que cambia es la ventana de serie, y cambia a favor:
sobre negro hay más tonos utilizables que sobre blanco.</p>
<div class="dark">
  <h3>Título en oscuro — ${dk("text", "heading")}</h3>
  <p style="margin:0 0 12px">Cuerpo sobre fondo ${DARK_PAGE} en ${dk("text", "body")}
  (${ratio(dk("text", "body"), DARK_PAGE)}). El durazno es el acento sobre oscuro;
  el naranja puro nunca va de texto pequeño aquí (${ratio(N, DARK_PAGE)}).</p>
  <button class="btn">Conoce nuestro trabajo</button>
  <p style="margin:16px 0 8px"><small>Rampas y su ventana de serie sobre negro:</small></p>
  ${rampas.map(([n, cells]) => rampRowTheme(n, cells, ventanas[n].oscuro)).join("\n  ")}
  <p style="margin:16px 0 8px"><small>Estados en oscuro — el éxito se afirma en el color
  del cuerpo del tema y la gravedad crece con la saturación, al revés que en claro:</small></p>
  <div class="estados">${estados.map(([k, ico, pal]) =>
    `<span class="est"><i style="color:${dk("state", k)}">${ico}</i>
     <span>${pal}</span></span>`).join("\n  ")}</div>
  <p style="margin:12px 0 0"><small>Verde: arranca en el paso 2 porque
  ${hex("color.verde-oscuro")} queda en ${ratio(hex("color.verde-oscuro"), DARK_PAGE)} contra el negro.
  Neutral: arranca en el paso 3 por la misma razón.</small></p>
</div>

<h2>Tipografía</h2>
<h1 style="margin:0">Título H1 — Space Grotesk Bold ${pt("font.size.h1")} pt</h1>
<h2 style="margin:8pt 0">H2 naranja ${pt("font.size.h2")} pt</h2>
<p>Cuerpo Calibri ${pt("font.size.body")} pt, interlineado ${T.raw("font.lineHeight.body")}. Las comunidades
son protagonistas: FUCAI acompaña, articula y fortalece. <strong>Los datos de
impacto van en cifra</strong>: 8 comunidades, 5.000 consultas.</p>
<p style="font-size:${pt("font.size.caption")}pt;color:${GT};font-style:italic">Caption ${pt("font.size.caption")} pt gris — pies de foto con contexto y crédito.</p>

<h2>Acciones (hover = naranja oscuro, nunca durazno)</h2>
<p>Pulsa <kbd>Tab</kbd> para ver el <strong>anillo de foco</strong>: ${T.raw("focus.ring.width").value} px
${T.raw("focus.ring.style")} en ${hex("focus.ring.color")}, con ${T.raw("focus.ring.offset").value} px de separación.
Es negro y no naranja porque el naranja desaparece sobre secciones naranjas (1:1) y verdes (1.6:1);
el negro alcanza ≥ 3:1 contra las ocho superficies claras. Matriz completa en
<code>06_accesibilidad/estandar-accesibilidad.md</code>.</p>
<button class="btn">Conoce nuestro trabajo</button>
<button class="btn sec">Súmate</button>
<p class="softbox">Caja suave sobre durazno: siempre con texto oscuro (${ratio(hex("color.durazno"), K)}).
El durazno nunca es color de texto sobre claro (${ratio(hex("color.durazno"), B)} con blanco).</p>

<h2>Estados (el éxito no es verde)</h2>
<p>El color vive en el <strong>ícono</strong>; la etiqueta va siempre en negro, porque
el naranja sobre blanco da ${ratio(N, B)} y no alcanza el 4.5:1 del texto de cuerpo.
Forma y palabra son obligatorias: el estado nunca se comunica solo con color.</p>
<div class="estados">${estados.map(([k, ico, pal]) =>
  `<span class="est"><i style="color:${hex("state." + k)}">${ico}</i>
   <span>${pal}</span><code>state.${k}</code></span>`).join("\n")}</div>
<p style="font-size:12px;color:${GT}">
<strong>El verde no aparece aquí a propósito.</strong> Es exclusivo de territorio por
regla del Manual v1.1, y en un módulo de chagras conviven registros territoriales y
registros aprobados: si el verde significa las dos cosas, deja de significar cualquiera.
FUCAI no celebra con color — colorea lo que pide atención. Lo verifica <code>[B11]</code>.</p>

<h2>Tabla FUCAI (solo filetes horizontales)</h2>
<table><tr><th>Territorio</th><th>Comunidades</th><th>Monto (COP)</th></tr>
<tr><td>La Guajira</td><td>12</td><td style="text-align:right">45.000.000</td></tr>
<tr><td>Amazonas</td><td>8</td><td style="text-align:right">38.500.000</td></tr>
<tr><td>Cauca</td><td>5</td><td style="text-align:right">21.300.000</td></tr></table>

<h2>Banda arena (portada)</h2>
<div class="banda">Agosto de 2026 · CC217 Naane (OIKOS–AICS)<br>
<em>Nuestro centro es la periferia</em> — slogan en gris texto (${ratio(A, GT)}), nunca naranja pequeño sobre arena (${ratio(A, N)}).</div>

<h2>Escala de espaciado (base 8 pt)</h2>
${spaceRow}

<footer>Fundación Caminos de Identidad — FUCAI · www.fucaicolombia.org · generado por scripts/generators/fucai_specimen.js</footer>
</body></html>`;

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT, html);
console.log("specimen generado:", path.relative(ROOT, OUT));
