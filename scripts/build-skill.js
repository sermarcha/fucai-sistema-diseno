/**
 * build-skill.js — Compilador del Sistema de Diseño FUCAI.
 * =============================================================================
 * Hace mecánico el principio del repo: 03_tokens/tokens.json es la fuente de verdad
 * y el skill/los documentos se DERIVAN de ahí. Dos responsabilidades:
 *
 *   [A] EMITIR el paquete del skill regenerado desde el sistema de diseño (--write):
 *       dist/skill/ con los tokens resueltos (JSON + CSS), las constantes de marca
 *       que embeben los generadores y la plataforma de marca (Misión/Visión/Valores).
 *       Así, el "skill" que se distribuye INCLUYE todo el sistema de diseño.
 *
 *   [B] VERIFICAR que las tablas marcadas <!-- [GEN] ... --> de la capa 02/06 sigan
 *       coincidiendo con los tokens (detección de deriva). Es la forma segura e
 *       idempotente de "mantener generadas" esas tablas.
 *
 * USO
 *   node scripts/build-skill.js            # dry-run: constantes + verificación [GEN]
 *   node scripts/build-skill.js --write     # además emite dist/skill/ (ignorado por git)
 * =============================================================================
 */
const fs = require("fs");
const path = require("path");
const T = require("./lib/tokens.js"); // C, FONT, SZ, PT, RAMP, flat, leaves, resolve, raw, meta

const ROOT = path.join(__dirname, "..");
const WRITE = process.argv.includes("--write");
const PACKAGE = process.argv.includes("--package");
const OUT = path.join(ROOT, "dist", "skill");

/* ============================ helpers de formato ========================== */
const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
const norm = (s) => String(s).replace(/−/g, "-").trim(); // normaliza el menos unicode

// Resuelve referencias también dentro de objetos (p. ej. el color de una sombra).
function deep(v) {
  v = T.resolve(v);
  if (isObj(v)) { const o = {}; for (const k of Object.keys(v)) o[k] = deep(v[k]); return o; }
  if (Array.isArray(v)) return v.map(deep);
  return v;
}
// Representación "de documento" de un valor (para verificar tablas [GEN]).
function display(v) {
  v = deep(v);
  if (typeof v === "string") return v.startsWith("#") ? v.toUpperCase() : v;
  // Números sin unidad (pesos, interlineados, razón de la escala, tracking).
  // Antes caían en el `return null` de abajo y NO se verificaban: las filas de
  // font.weight.*, font.lineHeight.* y font.tracking.* podían derivar en silencio.
  if (typeof v === "number") return String(v);
  if (Array.isArray(v)) return v.join(", ");
  if (isObj(v) && "value" in v && "unit" in v) return v.value + " " + v.unit;
  return null; // compuesto (p. ej. sombra): no se verifica como celda simple
}
// Valor CSS de un token según su forma.
function css(v) {
  v = deep(v);
  if (typeof v === "string") return v; // color hex
  if (Array.isArray(v)) {
    if (v.every((x) => typeof x === "number")) return "cubic-bezier(" + v.join(", ") + ")"; // easing
    return v.map((f) => (/\s/.test(f) ? "'" + f + "'" : f)).join(", "); // fontFamily
  }
  if (isObj(v) && "value" in v && "unit" in v) return "" + v.value + v.unit; // dimension/duration
  if (isObj(v) && "color" in v) { // shadow
    const d = (x) => "" + x.value + x.unit;
    return d(v.offsetX) + " " + d(v.offsetY) + " " + d(v.blur) + " " + d(v.spread) + " " + v.color;
  }
  return String(v);
}

/* ===================== [A] constantes de marca (snapshot) ================= */
function buildBrandConstants() {
  return { color: T.C, font: T.FONT, sizePt: T.PT, ramp: T.RAMP };
}

/* ===================== [B] verificación de tablas [GEN] =================== */
const GEN_TARGETS = [
  "GUIA-RAPIDA.md",
  "02_identidad-visual/color.md",
  "02_identidad-visual/tipografia.md",
  "02_identidad-visual/espaciado-y-layout.md",
  "02_identidad-visual/forma-y-profundidad.md",
  "02_identidad-visual/movimiento.md",
  "06_accesibilidad/estandar-accesibilidad.md",
  "04_componentes/appsheet/patrones.md",
];
const GEN_RE = /\[GEN\][^\n]*tokens\.json/;
const TOKEN_REF = /`((?:color|surface|brand|accent|text|font|space|layout|docx|pptx|appsheet|dataviz|radius|elevation|motion|focus|state)\.[A-Za-z0-9_.\-]+)`/g;

function checkGenTables() {
  const issues = [];
  let tablesChecked = 0, rowsChecked = 0;
  for (const rel of GEN_TARGETS) {
    const p = path.join(ROOT, rel);
    if (!fs.existsSync(p)) { issues.push(rel + ": ARCHIVO FALTANTE"); continue; }
    const lines = fs.readFileSync(p, "utf8").split("\n");
    let marker = null;
    for (const line of lines) {
      if (GEN_RE.test(line)) { marker = (/[Cc]ontraste|Manual/.test(line)) ? null : line; if (marker) tablesChecked++; continue; }
      if (!marker) continue;
      if (!line.trim().startsWith("|") || /^\|[\s|:-]+\|?\s*$/.test(line)) continue; // no fila / separador
      const refs = [...line.matchAll(TOKEN_REF)].map((m) => m[1].replace(/\.$/, ""));
      if (!refs.length) continue;
      for (const ref of refs) {
        if (!(ref in T.flat)) { issues.push(rel + ": token inexistente `" + ref + "`"); continue; }
        const d = display(T.flat[ref]);
        if (d === null) continue; // token compuesto (sombra): no verificable como celda
        rowsChecked++;
        const want = norm(d);
        if (!norm(line).includes(want)) issues.push(rel + ": `" + ref + "` esperaba \"" + want + "\" — no aparece en la fila");
      }
    }
  }
  // Caso especial: tabla de rampas (filas sin token por celda).
  const cm = fs.readFileSync(path.join(ROOT, "02_identidad-visual/color.md"), "utf8");
  const block = cm.split("dataviz.ramp.*) -->")[1] || "";
  const rampOf = (n) => Object.keys(T.leaves).filter((k) => k.startsWith("dataviz.ramp." + n + "."))
    .sort((a, b) => parseInt(a.split(".").pop()) - parseInt(b.split(".").pop()))
    .map((k) => String(T.resolve(T.leaves[k])).toUpperCase());
  for (const pair of [["Naranja —", "naranja"], ["Verde —", "verde"], ["Neutral —", "neutral"]]) {
    const label = pair[0], name = pair[1];
    const row = block.split("\n").find((l) => l.trim().startsWith("| " + label));
    if (!row) { issues.push("color.md: fila de rampa \"" + label + "\" no hallada"); continue; }
    tablesChecked++;
    const cells = row.split("|").slice(2, 9).map((c) => c.trim().toUpperCase());
    if (cells.join(",") !== rampOf(name).join(",")) issues.push("color.md: rampa " + name + " no coincide con dataviz.ramp." + name);
    else rowsChecked += 7;
  }
  return { issues, tablesChecked, rowsChecked };
}

/* ============ [B2] contraste WCAG calculado desde los tokens ============== */
// Fórmula WCAG 2.x de luminancia relativa y razón de contraste.
function relLum(hex) {
  const h = String(hex).replace("#", "");
  const ch = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}
function contrast(hexA, hexB) {
  const la = relLum(hexA), lb = relLum(hexB);
  const hi = Math.max(la, lb), lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}
const fmtRatio = (r) => String(Math.round(r * 10) / 10) + ":1"; // 21:1, 3.9:1…

// Verifica las tablas marcadas "[GEN] contraste calculado desde tokens.json":
// cada fila con exactamente dos tokens `color.*` debe declarar la razón calculada.
// DESIGN.md y el espejo del skill publican sus propias tablas de contraste y
// hasta ahora NADIE las verificaba, pese a que DESIGN.md viaja dentro del paquete
// que se sube a claude.ai: si derivaban, el agente leía cifras falsas.
const CONTRAST_TARGETS = ["GUIA-RAPIDA.md", "02_identidad-visual/color.md",
  "06_accesibilidad/estandar-accesibilidad.md", "DESIGN.md",
  "skill/fucai-branding/references/color-system.md"];
const CONTRAST_RE = /\[GEN\]\s*contraste calculado desde tokens\.json/;
function checkContrastTables() {
  const issues = [];
  let tablesChecked = 0, rowsChecked = 0;
  for (const rel of CONTRAST_TARGETS) {
    const p = path.join(ROOT, rel);
    if (!fs.existsSync(p)) { issues.push(rel + ": ARCHIVO FALTANTE"); continue; }
    let inTable = false, sawRow = false;
    for (const line of fs.readFileSync(p, "utf8").split("\n")) {
      if (CONTRAST_RE.test(line)) { inTable = true; sawRow = false; tablesChecked++; continue; }
      if (!inTable) continue;
      if (!line.trim().startsWith("|")) { if (sawRow) inTable = false; continue; }
      sawRow = true;
      if (/^\|[\s|:-]+\|?\s*$/.test(line)) continue;
      const refs = [...line.matchAll(/`(color\.[a-z\-]+)`/g)].map((m) => m[1]);
      const ratio = line.match(/(\d+(?:\.\d+)?):1/);
      if (refs.length !== 2 || !ratio) continue;
      for (const ref of refs) if (!(ref in T.flat)) issues.push(rel + ": token inexistente `" + ref + "`");
      if (refs.every((r) => r in T.flat)) {
        rowsChecked++;
        const want = fmtRatio(contrast(T.resolve(T.flat[refs[0]]), T.resolve(T.flat[refs[1]])));
        if (ratio[0] !== want) issues.push(rel + ": " + refs.join(" ↔ ") + " declara " + ratio[0] + " pero el cálculo WCAG da " + want);
      }
    }
  }
  return { issues, tablesChecked, rowsChecked };
}

/* ====== [B3] temas: mismas claves, paleta pura y sin deriva de valores ===== */
const THEME_DIR = path.join(ROOT, "03_tokens", "temas");
// Mapa clave-de-tema → token base equivalente (para verificar `claro`, el default).
const THEME_TO_BASE = {
  "surface.page": "surface.page.docx", "surface.warmth": "surface.warmth.docx",
  "surface.title": "surface.title.pptx", "surface.section": "surface.section.pptx",
  "component.docx.coverBand": "docx.cover.band", "component.docx.tableHeaderBg": "docx.tableHeader.bg",
  "component.pptx.titleBg": "pptx.titleSlide.bg", "component.appsheet.primary": "appsheet.primary",
};
function themeLeaves(obj, prefix, out) {
  for (const k of Object.keys(obj)) {
    if (k.startsWith("$")) continue;
    const v = obj[k];
    if (v && typeof v === "object" && "$value" in v) out[prefix.concat(k).join(".")] = String(v.$value).toUpperCase();
    else if (v && typeof v === "object") themeLeaves(v, prefix.concat(k), out);
  }
  return out;
}
function checkThemes() {
  const issues = [];
  const palette = new Set(Object.keys(T.leaves).filter((k) => k.startsWith("color."))
    .map((k) => String(T.resolve(T.leaves[k])).toUpperCase()));
  const themes = {};
  for (const f of fs.readdirSync(THEME_DIR).filter((x) => x.endsWith(".json"))) {
    themes[f] = themeLeaves(JSON.parse(fs.readFileSync(path.join(THEME_DIR, f), "utf8")), [], {});
  }
  const names = Object.keys(themes).sort();
  if (!names.length) return { issues: ["temas/: sin archivos"], themesChecked: 0 };
  // 1) mismas claves en todos los temas
  const refKeys = Object.keys(themes[names[0]]).sort().join("|");
  for (const n of names) {
    if (Object.keys(themes[n]).sort().join("|") !== refKeys) issues.push("temas/" + n + ": claves distintas al resto de temas");
    // 2) todo valor pertenece a la paleta de primitivos
    for (const [k, v] of Object.entries(themes[n])) if (!palette.has(v)) issues.push("temas/" + n + ": " + k + " = " + v + " no es un primitivo de color.*");
  }
  // 3) el tema `claro` (default) coincide con los tokens base resueltos
  const claro = themes["claro.json"] || {};
  for (const [k, v] of Object.entries(claro)) {
    const base = THEME_TO_BASE[k] || k;
    if (!(base in T.leaves)) { issues.push("temas/claro.json: " + k + " sin token base equivalente (" + base + ")"); continue; }
    const want = String(T.resolve(T.leaves[base])).toUpperCase();
    if (v !== want) issues.push("temas/claro.json: " + k + " = " + v + " ≠ token base " + base + " = " + want);
  }
  // 4) tienda-fucai y cobranding-naane usan la paleta FUCAI (decisión 2026-06): idénticos a claro
  for (const n of ["tienda-fucai.json", "cobranding-naane.json"]) {
    if (!themes[n]) continue;
    for (const [k, v] of Object.entries(themes[n])) if (claro[k] !== undefined && v !== claro[k]) issues.push("temas/" + n + ": " + k + " = " + v + " difiere de claro (" + claro[k] + ") — la decisión 2026-06 fija paleta FUCAI");
  }
  return { issues, themesChecked: names.length };
}

/* ===== [B6] escala web derivada + regla de scope por plataforma =========== */
// Dos reglas nuevas que, si solo vivieran en prosa, no contarían como hechas:
//
//  (1) ESCALA DERIVADA — los tamaños de pantalla salen de font.scale (base,
//      razón y mapa rol → paso), no se escriben a mano. Restricciones de FUCAI:
//      ningún rol por debajo de 12 px, el cuerpo web es exactamente la base, y
//      existe al menos un paso `display` por encima de H1 para el hero. Que la
//      TABLA coincida con la fórmula ya lo garantiza [GEN], porque los tamaños
//      derivados viven en el mapa plano como cualquier otro token; aquí se
//      verifica además que ningún rol se quede fuera de la tabla.
//
//  (2) SCOPE POR PLATAFORMA — el segmento de plataforma va inmediatamente antes
//      de lo que ramifica: de sufijo si acota una hoja (`surface.page.web`), de
//      infijo si acota una subescala entera (`font.size.web.h1`, `space.web.md`).
//      Los contratos de nivel 3 conservan su espacio de nombres de primer nivel,
//      y esa lista es CERRADA. Consecuencia verificable: lo que está bajo
//      `.web` se mide en px/rem y lo que no, en pt (regla 3: la impresión no
//      cambia). Ver 03_tokens/taxonomia.md.
const MIN_ROLE_PX = 12;
const TOP_LEVEL_GROUPS = [
  // nivel 1/2 — categorías de valor
  "color", "surface", "brand", "accent", "text", "font", "space", "layout",
  "dataviz", "radius", "elevation", "motion", "focus", "state",
  // nivel 3 — contratos de plataforma (lista cerrada)
  "docx", "pptx", "appsheet", "email",
];
const WEB_UNITS = ["px", "rem"];
const PRINT_UNITS = ["pt"];

function checkScaleAndScope() {
  const issues = [];
  const W = T.WEB;
  const roles = Object.keys(W.px);
  let rolesChecked = 0, leavesChecked = 0;

  // (1) escala derivada
  if (!roles.length) issues.push("font.scale.step.*: no hay ningún rol mapeado");
  for (const r of roles) {
    rolesChecked++;
    if (W.px[r] < MIN_ROLE_PX)
      issues.push("font.scale.step." + r + ": paso " + W.step[r] + " da " + W.px[r] +
        " px, por debajo del mínimo de " + MIN_ROLE_PX + " px");
  }
  if (roles.includes("body") && W.px.body !== W.basePx)
    issues.push("font.scale.step.body: el cuerpo web debe ser exactamente la base (" +
      W.basePx + " px) y da " + W.px.body + " px");
  const maxRole = roles.reduce((a, b) => (W.px[b] > W.px[a] ? b : a), roles[0]);
  if (roles.includes("h1") && !(W.px[maxRole] > W.px.h1))
    issues.push("font.scale.step: falta un paso display por encima de H1 (hero)");

  // (1b) ningún rol se queda fuera de la tabla [GEN] de tipografía
  const tipo = path.join(ROOT, "02_identidad-visual", "tipografia.md");
  if (!fs.existsSync(tipo)) issues.push("02_identidad-visual/tipografia.md: ARCHIVO FALTANTE");
  else {
    const src = fs.readFileSync(tipo, "utf8");
    for (const r of roles)
      if (!src.includes("`font.size.web." + r + "`"))
        issues.push("02_identidad-visual/tipografia.md: el rol `font.size.web." + r +
          "` no aparece en ninguna tabla");
  }

  // (2) scope por plataforma
  for (const k of Object.keys(T.flat)) {
    const top = k.split(".")[0];
    if (!TOP_LEVEL_GROUPS.includes(top))
      issues.push("tokens.json: grupo de primer nivel `" + top + "` fuera de la lista cerrada de la taxonomía");
    if (!/^(font\.size|space|layout\.breakpoint)\./.test(k)) continue;
    const v = deep(T.flat[k]);
    if (!isObj(v) || !("unit" in v)) continue;
    leavesChecked++;
    // `layout.breakpoint.*` solo existe en pantalla, como radius/elevation/motion:
    // no lleva segmento de plataforma, pero su unidad sí es de pantalla.
    const isWeb = k.startsWith("font.size.web.") || k.startsWith("space.web.") ||
      k.startsWith("layout.breakpoint.");
    const want = isWeb ? WEB_UNITS : PRINT_UNITS;
    if (!want.includes(v.unit))
      issues.push("tokens.json: `" + k + "` está en " + v.unit + " y el scope " +
        (isWeb ? "web exige px o rem" : "de impresión exige pt"));
  }
  return { issues, rolesChecked, leavesChecked };
}

/* ===== [B4] CSS/HTML de Squarespace: hex de la paleta Y medidas de token === */
// [B4] vigilaba solo los hex. Con medidas nuevas en ese archivo eso ya no basta:
// un `outline: 2px` escrito a mano es tan deriva como un `#E94513` escrito a mano.
// La salida es la que pedia el plan: un bloque `:root` de custom properties
// GENERADO desde los tokens, y regiones marcadas donde no se admite ningun valor
// literal. Tres comprobaciones:
//
//   1. Ningun hex fuera de la paleta (lo de siempre).
//   2. El bloque entre [TOKENS:ROOT] coincide EXACTAMENTE con lo que emite el
//      build. Si alguien lo edita a mano, el CI lo ve.
//   3. Dentro de una region [TOKENS] no puede haber ni un hex ni una medida
//      literal: todo pasa por var(--fucai-*). Las regiones se marcan a medida
//      que cada bloque del CSS se migra, asi que la regla crece sin obligar a
//      reescribir de golpe un archivo que ya esta en produccion.
const WEB_IMPL_DIR = path.join(ROOT, "04_componentes", "web", "squarespace");
const WEB_CSS = path.join(WEB_IMPL_DIR, "fucai-custom.css");
const ROOT_OPEN = "/* [TOKENS:ROOT] */", ROOT_CLOSE = "/* [/TOKENS:ROOT] */";
const TOK_OPEN = "/* [TOKENS] */", TOK_CLOSE = "/* [/TOKENS] */";

// Grupos de PANTALLA: son los unicos que tiene sentido pegar en una hoja de
// estilos. Las escalas en pt se quedan fuera a proposito — ver [B9] y la nota de
// 02_identidad-visual/espaciado-y-layout.md sobre 1 pt = 1,333 px.
const WEB_VAR_GROUPS = [
  ["color.", (k) => "color-" + k.split(".")[1]],
  ["radius.", (k) => "radius-" + k.split(".")[1]],
  ["elevation.", (k) => "elevation-" + k.split(".")[1]],
  ["motion.", (k) => k.replace("motion.", "").replace(".", "-")],
  ["font.family.", (k) => "font-" + k.split(".")[2]],
  ["font.size.web.", (k) => "font-size-" + k.split(".")[3]],
  ["font.lineHeight.web.", (k) => "line-height-" + k.split(".")[3]],
  ["space.web.", (k) => "space-web-" + k.split(".")[2]],
  ["focus.ring.", (k) => "focus-ring-" + k.split(".")[2]],
  ["layout.breakpoint.", (k) => "breakpoint-" + k.split(".")[2]],
];
function squarespaceRootBlock() {
  const lines = [ROOT_OPEN, ":root {"];
  for (const [prefix, name] of WEB_VAR_GROUPS)
    for (const k of Object.keys(T.flat).filter((x) => x.startsWith(prefix)))
      lines.push("  --fucai-" + name(k) + ": " + css(T.flat[k]) + ";");
  lines.push("}", ROOT_CLOSE);
  return lines.join("\n");
}
// Reescribe la region generada dentro del CSS de Squarespace (solo con --write).
function writeSquarespaceRoot() {
  if (!fs.existsSync(WEB_CSS)) return false;
  const src = fs.readFileSync(WEB_CSS, "utf8");
  const i = src.indexOf(ROOT_OPEN), j = src.indexOf(ROOT_CLOSE);
  if (i < 0 || j < 0) return false;
  const out = src.slice(0, i) + squarespaceRootBlock() + src.slice(j + ROOT_CLOSE.length);
  if (out !== src) fs.writeFileSync(WEB_CSS, out);
  return true;
}
// Regiones [TOKENS] (sin contar la generada) donde no se admiten literales.
function tokenRegions(src) {
  const out = [];
  let from = 0;
  for (;;) {
    const i = src.indexOf(TOK_OPEN, from);
    if (i < 0) break;
    const j = src.indexOf(TOK_CLOSE, i);
    if (j < 0) break;
    out.push(src.slice(i + TOK_OPEN.length, j));
    from = j + TOK_CLOSE.length;
  }
  return out;
}

function checkWebCss() {
  const issues = [];
  let filesChecked = 0, hexChecked = 0;
  if (!fs.existsSync(WEB_IMPL_DIR)) return { issues, filesChecked, hexChecked };
  const palette = new Set(Object.keys(T.leaves).filter((k) => k.startsWith("color."))
    .map((k) => String(T.resolve(T.leaves[k])).toUpperCase()));
  for (const f of fs.readdirSync(WEB_IMPL_DIR).filter((x) => /\.(css|html)$/.test(x))) {
    filesChecked++;
    const src = fs.readFileSync(path.join(WEB_IMPL_DIR, f), "utf8");
    for (const m of src.matchAll(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g)) {
      let hex = m[1].toUpperCase();
      if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
      hexChecked++;
      if (!palette.has("#" + hex)) issues.push("web/squarespace/" + f + ": #" + hex + " no es un primitivo de color.* (deriva del CSS frente a los tokens)");
    }
  }
  // 2) el bloque :root generado no se edita a mano
  let regionsChecked = 0;
  if (fs.existsSync(WEB_CSS)) {
    const src = fs.readFileSync(WEB_CSS, "utf8");
    const i = src.indexOf(ROOT_OPEN), j = src.indexOf(ROOT_CLOSE);
    if (i < 0 || j < 0) issues.push("web/squarespace/fucai-custom.css: falta el bloque generado " + ROOT_OPEN);
    else if (src.slice(i, j + ROOT_CLOSE.length) !== squarespaceRootBlock())
      issues.push("web/squarespace/fucai-custom.css: el bloque :root generado no coincide con los tokens — regenéralo con `npm run build`");
    // 3) dentro de una región [TOKENS] todo valor sale de una variable
    for (const region of tokenRegions(src)) {
      regionsChecked++;
      for (const m of region.matchAll(/#[0-9a-fA-F]{3,8}\b/g))
        issues.push("web/squarespace/fucai-custom.css: " + m[0] + " literal dentro de una región [TOKENS]; usa var(--fucai-…)");
      // medidas literales: 2px, 1.5rem, 250ms… (0 sin unidad sí se admite)
      for (const m of region.matchAll(/(?<![\w(.-])\d+(?:\.\d+)?(px|rem|em|ms|s)\b/g))
        issues.push("web/squarespace/fucai-custom.css: medida literal `" + m[0] + "` dentro de una región [TOKENS]; usa var(--fucai-…)");
    }
  }
  return { issues, filesChecked, hexChecked, regionsChecked };
}

/* ============ [B11] colores de estado: la regla del verde, mecanica ======== */
// Los `state.*` llevan dentro una decision de marca que, escrita solo en prosa,
// alguien revertiria en seis meses sin darse cuenta: **el exito NO es verde**.
// El verde es exclusivo de territorio por regla del Manual v1.1, y tenir de verde
// un "aprobado" volveria ambiguo el color en las apps donde ambas cosas conviven.
// Aqui esa regla deja de depender de la buena memoria.
//
// Tres comprobaciones:
//   1. Ningun `state.*` resuelve a un verde de la paleta, en ningun tema.
//   2. Cada estado alcanza >= 3:1 contra la superficie de pagina de su tema
//      (umbral de componente no textual: el color vive en el icono).
//   3. La tabla de estados declara FORMA y PALABRA para cada uno. Es la version
//      verificable de "el estado nunca se comunica solo con color".
const STATE_MIN = 3.0;
function greenPrimitives() {
  return new Set(Object.keys(T.leaves)
    .filter((k) => /^color\.verde/.test(k))
    .map((k) => String(T.resolve(T.leaves[k])).toUpperCase()));
}
function checkStates() {
  const issues = [];
  const greens = greenPrimitives();
  const keys = Object.keys(T.leaves).filter((k) => k.startsWith("state.")).sort();
  let pairsChecked = 0;
  if (!keys.length) return { issues: ["tokens.json: no hay ningún `state.*`"], pairsChecked, keys };

  // 1 y 2 sobre la base
  const white = String(T.resolve(T.leaves["surface.page.web"]));
  for (const k of keys) {
    const v = String(T.resolve(T.leaves[k])).toUpperCase();
    if (greens.has(v))
      issues.push("`" + k + "` = " + v + ": un color de estado NUNCA es verde — el verde es exclusivo de territorio (Manual v1.1)");
    pairsChecked++;
    const c = contrast(v, white);
    if (c < STATE_MIN)
      issues.push("`" + k + "` sobre el lienzo claro: " + fmtRatio(c) + ", por debajo de " + STATE_MIN + ":1");
  }

  // 1 y 2 en cada tema
  for (const [theme, surface] of Object.entries(themeSurfaces())) {
    const t = JSON.parse(fs.readFileSync(path.join(THEME_DIR, theme + ".json"), "utf8"));
    for (const k of keys) {
      const leaf = k.split(".")[1];
      const v = t.state && t.state[leaf] && t.state[leaf].$value;
      if (!v) { issues.push("temas/" + theme + ".json: falta state." + leaf); continue; }
      const hex = String(v).toUpperCase();
      if (greens.has(hex))
        issues.push("temas/" + theme + ".json: state." + leaf + " = " + hex + " es verde — el verde es exclusivo de territorio");
      pairsChecked++;
      const c = contrast(hex, surface);
      if (c < STATE_MIN)
        issues.push("temas/" + theme + ".json: state." + leaf + " (" + hex + ") sobre su lienzo " + surface +
          " da " + fmtRatio(c) + ", por debajo de " + STATE_MIN + ":1");
    }
  }

  // 3. forma y palabra declaradas: "nunca solo color", verificable
  const rel = "02_identidad-visual/color.md";
  const block = (fs.readFileSync(path.join(ROOT, rel), "utf8").split("[B11] estados")[1] || "");
  if (!block) issues.push(rel + ": falta la tabla [B11] de estados");
  else for (const k of keys) {
    const row = block.split("\n").find((l) => l.includes("`" + k + "`"));
    if (!row) { issues.push(rel + ": `" + k + "` no aparece en la tabla de estados"); continue; }
    const cells = row.split("|").map((c) => c.trim());
    // columnas: | Estado | Token | Forma (ícono) | Palabra | Color | …
    const forma = cells[3] || "", palabra = cells[4] || "";
    if (!forma || forma === "—") issues.push(rel + ": `" + k + "` no declara FORMA (ícono); el estado no puede comunicarse solo con color");
    if (!palabra || palabra === "—") issues.push(rel + ": `" + k + "` no declara PALABRA (etiqueta); el estado no puede comunicarse solo con color");
  }
  return { issues, pairsChecked, keys };
}

/* ========== [B10] matriz de contraste del anillo de foco =================== */
// WCAG 2.2 pide foco visible con >= 3:1 contra el fondo. La trampa es creer que
// "el fondo" es la pagina: el anillo aparece sobre CUALQUIER superficie y junto a
// CUALQUIER relleno, y el acento naranja del sistema se vuelve invisible sobre
// una seccion naranja (1.00:1) o verde (1.62:1). Por eso esto no mira
// `surface.page`: calcula la matriz completa.
//
// Regla que verifica, y que es la que esta escrita en el estandar: el anillo es
// NEGRO sobre cualquier superficie que no sea el lienzo oscuro, y BLANCO sobre
// el lienzo oscuro. Una superficie clara dentro de una pagina oscura (una banda
// arena) sigue siendo una superficie clara y lleva el anillo negro.
const FOCUS_BACKGROUNDS = [
  ["Blanco (lienzo claro)", "color.blanco"],
  ["Arena (banda o sección)", "color.arena"],
  ["Arena claro (caja)", "color.arena-claro"],
  ["Durazno (caja suave)", "color.durazno"],
  ["Naranja (botón o sección)", "color.naranja"],
  ["Naranja oscuro (hover)", "color.naranja-oscuro"],
  ["Verde (sección de territorio)", "color.verde"],
  ["Verde claro (badge)", "color.verde-claro"],
];
const FOCUS_MIN = 3.0;

function checkFocusRing() {
  const issues = [];
  let pairsChecked = 0;
  const ring = String(T.resolve(T.leaves["focus.ring.color"]));
  const dark = String(T.resolve(T.leaves["color.negro"]));

  // 1) el anillo base contra las ocho superficies claras y rellenos de marca
  for (const [label, tok] of FOCUS_BACKGROUNDS) {
    pairsChecked++;
    const c = contrast(ring, T.resolve(T.leaves[tok]));
    if (c < FOCUS_MIN)
      issues.push("focus.ring.color (" + ring + ") sobre " + label + ": " + fmtRatio(c) +
        " — por debajo de " + FOCUS_MIN + ":1 que exige WCAG 2.2 para el foco");
  }

  // 2) el anillo de cada tema contra el lienzo de ese tema
  for (const [theme, surface] of Object.entries(themeSurfaces())) {
    const f = path.join(THEME_DIR, theme + ".json");
    const t = JSON.parse(fs.readFileSync(f, "utf8"));
    const tr = t.focus && t.focus.ring && t.focus.ring.color && t.focus.ring.color.$value;
    if (!tr) { issues.push("temas/" + theme + ".json: falta focus.ring.color"); continue; }
    pairsChecked++;
    const c = contrast(String(tr), surface);
    if (c < FOCUS_MIN)
      issues.push("temas/" + theme + ".json: el anillo " + tr + " sobre su lienzo " + surface +
        " da " + fmtRatio(c) + ", por debajo de " + FOCUS_MIN + ":1");
  }

  // 3) la matriz publicada en el estándar debe coincidir con el cálculo
  const rel = "06_accesibilidad/estandar-accesibilidad.md";
  const src = fs.readFileSync(path.join(ROOT, rel), "utf8");
  const block = src.split("[B10] matriz de foco")[1] || "";
  if (!block) issues.push(rel + ": falta la matriz [B10] del anillo de foco");
  else for (const [label, tok] of FOCUS_BACKGROUNDS) {
    const row = block.split("\n").find((l) => l.trim().startsWith("| " + label.split(" (")[0] + " "));
    if (!row) { issues.push(rel + ": falta la fila «" + label.split(" (")[0] + "» en la matriz de foco"); continue; }
    const bg = T.resolve(T.leaves[tok]);
    for (const [name, c] of [["negro", contrast(dark, bg)], ["blanco", contrast(String(T.resolve(T.leaves["color.blanco"])), bg)]]) {
      pairsChecked++;
      if (!row.includes(fmtRatio(c)))
        issues.push(rel + ": fila «" + label.split(" (")[0] + "», anillo " + name + ": el cálculo da " +
          fmtRatio(c) + " y la fila no lo declara");
    }
  }
  return { issues, pairsChecked, ring };
}

/* ====== [B9] alcance de pantalla: la impresion no consume grupos de UI ===== */
// `radius`, `elevation`, `motion`, `focus` y `layout.breakpoint` son grupos de
// PANTALLA. Word, PowerPoint y Excel son planos. Hasta ahora eso era una
// convencion escrita en prosa que nada impedia romper: bastaba con que alguien
// leyera `elevation.sm` desde fucai_docx.js para que un documento empezara a
// llevar sombra. Esta comprobacion lo hace fallar.
const PRINT_GENERATORS = [
  "scripts/generators/fucai_docx.js",
  "scripts/generators/fucai_pptx.js",
  "scripts/generators/fucai_xlsx.py",
];
const SCREEN_ONLY_GROUPS = ["radius", "elevation", "motion", "focus", "layout.breakpoint"];

function checkScreenScope() {
  const issues = [];
  let filesChecked = 0;
  for (const rel of PRINT_GENERATORS) {
    const p = path.join(ROOT, rel);
    if (!fs.existsSync(p)) { issues.push(rel + ": ARCHIVO FALTANTE"); continue; }
    filesChecked++;
    // Se ignoran comentarios de linea para no castigar una mencion explicativa.
    const src = fs.readFileSync(p, "utf8").split("\n")
      .filter((l) => !/^\s*(\/\/|#|\*)/.test(l)).join("\n");
    for (const g of SCREEN_ONLY_GROUPS)
      if (new RegExp('["\'`]' + g.replace(".", "\\.") + '[.\\"\'`]').test(src))
        issues.push(rel + ": consume `" + g + ".*`, que es un grupo solo de pantalla (los documentos son planos)");
  }
  return { issues, filesChecked };
}

/* ==== [B8] ventana de serie de las rampas, por tema (dataviz en oscuro) ==== */
// Cierra el vacio «las rampas de visualizacion de datos no se re-especifican
// para fondo negro» (analisis-de-vacios.md §3).
//
// El hallazgo, calculado: las rampas NO necesitan hexes distintos en oscuro. Lo
// que cambia con la superficie es CUANTOS de sus siete pasos pueden llevar una
// serie, y eso es justo lo que nunca estuvo escrito. Un paso sirve como serie si
//
//   (a) alcanza >= 3:1 contra la superficie de pagina de ese tema, y
//   (b) se distingue del paso anterior de la ventana con >= 1.25:1.
//
// El umbral 1.25 no es arbitrario: separa exactamente las tres colas confusas de
// la paleta (1.05 en naranja 6-7, 1.10 en verde 6-7, 1.23 en neutral 6-7) y deja
// pasar todos los demas pares contiguos, cuyo minimo es 1.27.
const SERIES_MIN_CONTRAST = 3.0;
const SERIES_MIN_STEP = 1.25;
const RAMP_LABELS = { naranja: "Naranja", verde: "Verde", neutral: "Neutral" };

function rampHexes(name) {
  return [1, 2, 3, 4, 5, 6, 7].map((i) => String(T.resolve(T.leaves["dataviz.ramp." + name + "." + i])));
}
// Ventana contigua de pasos utilizables como serie sobre una superficie dada.
// El negro queda fuera por regla de marca («el negro nunca como serie»,
// 02_identidad-visual/color.md), aunque su contraste sea inmejorable.
function seriesWindow(hexes, surface) {
  const black = String(T.resolve(T.leaves["color.negro"])).toUpperCase();
  const eligible = (h) => h.toUpperCase() !== black && contrast(h, surface) >= SERIES_MIN_CONTRAST;
  let start = -1;
  for (let i = 0; i < hexes.length; i++) if (eligible(hexes[i])) { start = i; break; }
  if (start < 0) return null;
  let end = start;
  while (end + 1 < hexes.length && eligible(hexes[end + 1]) &&
         contrast(hexes[end], hexes[end + 1]) >= SERIES_MIN_STEP) end++;
  return { start: start + 1, end: end + 1 }; // 1-indexado, como los tokens
}
const windowText = (w) => (w ? "pasos " + w.start + "–" + w.end : "ningún paso");

// Superficie de página de cada tema (temas/*.json → surface.page).
function themeSurfaces() {
  const out = {};
  for (const f of fs.readdirSync(THEME_DIR).filter((x) => x.endsWith(".json"))) {
    const t = JSON.parse(fs.readFileSync(path.join(THEME_DIR, f), "utf8"));
    const v = t.surface && t.surface.page && t.surface.page.$value;
    if (v) out[f.replace(/\.json$/, "")] = String(v).toUpperCase();
  }
  return out;
}

function checkRampSeries() {
  const issues = [];
  const surfaces = themeSurfaces();
  const computed = {}; // tema → rampa → texto
  for (const [theme, surface] of Object.entries(surfaces)) {
    computed[theme] = {};
    for (const name of Object.keys(RAMP_LABELS)) {
      const w = seriesWindow(rampHexes(name), surface);
      computed[theme][name] = windowText(w);
      if (!w) { issues.push("temas/" + theme + ": la rampa " + name + " no tiene ningún paso con ≥ 3:1 contra su superficie"); continue; }
      // Reglas duras de dataviz, verificadas sobre la ventana resultante.
      const black = String(T.resolve(T.leaves["color.negro"])).toUpperCase();
      const palette = new Set(Object.keys(T.leaves).filter((x) => x.startsWith("color."))
        .map((x) => String(T.resolve(T.leaves[x])).toUpperCase()));
      const hexes = rampHexes(name).map((h) => h.toUpperCase());
      for (let i = w.start - 1; i < w.end; i++) {
        if (hexes[i] === black)
          issues.push("temas/" + theme + ": la rampa " + name + " usa el negro como serie (paso " + (i + 1) + ")");
        if (!palette.has(hexes[i]))
          issues.push("temas/" + theme + ": la rampa " + name + " paso " + (i + 1) + " (" + hexes[i] + ") no es un primitivo de color.*");
      }
    }
  }
  // La tabla de color.md debe declarar exactamente lo calculado.
  const rel = "02_identidad-visual/color.md";
  const src = fs.readFileSync(path.join(ROOT, rel), "utf8");
  const block = src.split("[B8] ventana de serie")[1] || "";
  let rowsChecked = 0;
  for (const [name, label] of Object.entries(RAMP_LABELS)) {
    const row = block.split("\n").find((l) => l.trim().startsWith("| " + label + " "));
    if (!row) { issues.push(rel + ": falta la fila de la rampa " + label + " en la tabla [B8]"); continue; }
    for (const theme of ["claro", "oscuro"]) {
      const want = computed[theme] && computed[theme][name];
      if (!want) { issues.push(rel + ": no hay tema `" + theme + "` para comparar"); continue; }
      rowsChecked++;
      if (!row.includes(want))
        issues.push(rel + ": rampa " + label + ", tema " + theme + ": el cálculo da «" + want + "» y la tabla no lo declara");
    }
  }
  return { issues, rowsChecked, computed, surfaces };
}

/* ===== [B7] regla de cadena de la taxonomía: componente -> semantico -> primitivo = */
// `03_tokens/taxonomia.md` fija tres reglas innegociables que hasta ahora solo
// vivian en prosa. Son exactamente las que hacen que un alias como
// `radius.element` sea fiable: si alguien bajara un hex a un semantico o dejara
// que un token de componente apuntara directo a la paleta, la cadena de un solo
// punto de cambio se rompe sin que nada avise.
//
//   1. Ningun hex literal fuera de `color.*`.
//   2. Los semanticos (surface, brand, accent, text) SOLO referencian primitivos.
//   3. Los de componente (docx, pptx, appsheet, email) NO apuntan a un primitivo:
//      pasan por un semantico. Excepcion documentada: `dataviz.ramp.*`, donde cada
//      paso referencia un primitivo a proposito (taxonomia.md).
//   4. Todo alias resuelve: ninguna referencia rota ni ciclica.
const SEMANTIC_GROUPS = ["surface", "brand", "accent", "text", "state"];
const COMPONENT_GROUPS = ["docx", "pptx", "appsheet", "email"];
const HEX_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
const REF_RE = /^\{([^}]+)\}$/;

function checkChain() {
  const issues = [];
  let leavesChecked = 0, aliasesChecked = 0;
  for (const [k, rawValue] of Object.entries(T.leaves)) {
    leavesChecked++;
    const top = k.split(".")[0];
    const refMatch = typeof rawValue === "string" ? rawValue.trim().match(REF_RE) : null;

    // (1) hex literal solo en color.*
    if (typeof rawValue === "string" && HEX_RE.test(rawValue.trim()) && top !== "color")
      issues.push("`" + k + "` = " + rawValue + ": hex literal fuera de color.* (regla 1 de la taxonomía)");

    if (!refMatch) {
      // (2) un semántico sin referencia es un valor crudo donde no debe haberlo
      if (SEMANTIC_GROUPS.includes(top))
        issues.push("`" + k + "`: un token semántico debe referenciar un primitivo, no traer un valor propio");
      continue;
    }
    aliasesChecked++;
    const target = refMatch[1];

    // (4) la referencia existe y resuelve
    if (!(target in T.leaves)) { issues.push("`" + k + "` → {" + target + "}: referencia rota"); continue; }
    try { T.resolve(rawValue); } catch (e) { issues.push("`" + k + "`: " + e.message); continue; }

    // (2) semántico → primitivo
    if (SEMANTIC_GROUPS.includes(top) && !target.startsWith("color."))
      issues.push("`" + k + "` → {" + target + "}: un semántico solo referencia primitivos de color.* (regla 2)");

    // (3) componente ↛ primitivo (dataviz.ramp.* es la excepción documentada)
    if (COMPONENT_GROUPS.includes(top) && target.startsWith("color."))
      issues.push("`" + k + "` → {" + target + "}: un token de componente no apunta directo a la paleta; pasa por un semántico (regla 2)");
  }
  return { issues, leavesChecked, aliasesChecked };
}

/* ===================== [A] emitir el paquete dist/skill =================== */
function section(md, title) { // extrae "## title" hasta el próximo "## "
  const re = new RegExp("(^|\\n)## " + title + "[^\\n]*\\n([\\s\\S]*?)(?=\\n## |$)");
  const m = md.match(re);
  return m ? m[2].trim() : "";
}
function emitBundle(outDir) {
  outDir = outDir || OUT;
  fs.mkdirSync(outDir, { recursive: true });
  const meta = T.meta || {};

  const flatResolved = {};
  for (const k of Object.keys(T.flat)) flatResolved[k] = deep(T.flat[k]);
  fs.writeFileSync(path.join(outDir, "tokens.flat.json"), JSON.stringify(flatResolved, null, 2) + "\n");
  fs.writeFileSync(path.join(outDir, "brand-constants.json"), JSON.stringify(buildBrandConstants(), null, 2) + "\n");

  const cssVar = (name, val) => "  --fucai-" + name + ": " + css(val) + ";";
  const pick = (pre) => Object.keys(T.flat).filter((k) => k.startsWith(pre));
  const colorVars = pick("color.").map((k) => cssVar("color-" + k.split(".")[1], T.flat[k]));
  const rampVars = pick("dataviz.ramp.").map((k) => { const s = k.split("."); return cssVar("ramp-" + s[2] + "-" + s[3], T.flat[k]); });
  const radiusVars = pick("radius.").map((k) => cssVar("radius-" + k.split(".")[1], T.flat[k]));
  const elevVars = pick("elevation.").map((k) => cssVar("elevation-" + k.split(".")[1], T.flat[k]));
  const motionVars = pick("motion.").map((k) => cssVar(k.replace("motion.", "").replace(".", "-"), T.flat[k]));
  const fontVars = pick("font.family.").map((k) => cssVar("font-" + k.split(".")[2], T.flat[k]));
  // Escala de pantalla: derivada de font.scale, no almacenada en tokens.json.
  const sizeVars = pick("font.size.web.").map((k) => cssVar("font-size-" + k.split(".")[3], T.flat[k]));
  const lhVars = pick("font.lineHeight.web.").map((k) => cssVar("line-height-" + k.split(".")[3], T.flat[k]));
  // space.* (pt, impresión) y space.web.* (px, pantalla) conviven: el nombre de la
  // variable conserva el scope, porque 16 pt y 16 px NO son lo mismo.
  const spaceVars = pick("space.").map((k) => cssVar("space-" + k.split(".").slice(1).join("-"), T.flat[k]));
  const cssOut = [
    "/* FUCAI — variables CSS generadas desde 03_tokens/tokens.json. NO editar a mano. */",
    "/* " + (meta.org || "FUCAI") + " · " + (meta.slogan || "") + " */",
    ":root {",
    "  /* Colores */", colorVars.join("\n"),
    "  /* Rampas de visualización de datos */", rampVars.join("\n"),
    "  /* Radios */", radiusVars.join("\n"),
    "  /* Elevación (box-shadow) */", elevVars.join("\n"),
    "  /* Movimiento */", motionVars.join("\n"),
    "  /* Tipografía */", fontVars.join("\n"),
    "  /* Escala de pantalla (derivada de font.scale) */", sizeVars.join("\n"),
    "  /* Interlineado de pantalla, por tramos */", lhVars.join("\n"),
    "  /* Espaciado */", spaceVars.join("\n"),
    "}", "",
  ].join("\n");
  fs.writeFileSync(path.join(outDir, "tokens.css"), cssOut);

  const plat = fs.readFileSync(path.join(ROOT, "01_fundamentos/plataforma-de-marca.md"), "utf8");
  const platOut = [
    "# FUCAI — Plataforma de marca (generado)",
    "> " + (meta.org || "") + " · NIT " + (meta.nit || "") + " · *" + (meta.slogan || "") + "*",
    "> Extraído de 01_fundamentos/plataforma-de-marca.md por build-skill.js.",
    "", "## Propósito", section(plat, "Propósito"),
    "", "## Misión", section(plat, "Misión"),
    "", "## Visión", section(plat, "Visión"),
    "", "## Valores", section(plat, "Valores"),
    "", "## Pilares", section(plat, "Los cuatro pilares"), "",
  ].join("\n");
  fs.writeFileSync(path.join(outDir, "brand-platform.md"), platOut);

  fs.writeFileSync(path.join(outDir, "MANIFEST.md"),
    "# Paquete del skill FUCAI (generado)\n\n" +
    "- Versión de tokens: " + (meta.version || "?") + "\n- Manual: " + (meta.manual || "?") + "\n" +
    "- Generado por: scripts/build-skill.js\n- Fuente de verdad: 03_tokens/tokens.json\n\n" +
    "Contenido: tokens.flat.json (tokens resueltos), brand-constants.json (constantes que " +
    "embeben los generadores), tokens.css (variables web/AppSheet), brand-platform.md " +
    "(misión/visión/valores/pilares). Este paquete representa el skill que INCLUYE todo el " +
    "sistema de diseño. dist/ no se versiona (ver .gitignore).\n");

  return fs.readdirSync(outDir);
}

/* ============== [A] empaquetar un skill subible a claude.ai ============== */
// Borrado robusto: en Windows/monturas, un archivo copiado como solo-lectura
// no se puede desenlazar (EPERM); se le devuelve permiso de escritura antes.
function rmrf(p) {
  if (!fs.existsSync(p)) return;
  for (const e of fs.readdirSync(p, { withFileTypes: true })) {
    const child = path.join(p, e.name);
    if (e.isDirectory()) rmrf(child);
    else { try { fs.chmodSync(child, 0o644); } catch (_) {} try { fs.rmSync(child, { force: true }); } catch (_) {} }
  }
  try { fs.rmSync(p, { recursive: true, force: true }); } catch (_) {}
}
function packageSkill() {
  const SRC = path.join(ROOT, "skill", "fucai-branding");
  const PKG_ROOT = path.join(ROOT, "dist", "skill-package");
  const PKG = path.join(PKG_ROOT, "fucai-branding");
  rmrf(PKG_ROOT);
  fs.mkdirSync(PKG, { recursive: true });
  fs.cpSync(SRC, PKG, { recursive: true }); // copia íntegra del skill (references, scripts, assets, SKILL.md)
  // la copia puede heredar solo-lectura: devolver escritura para poder regenerar
  (function chmodAll(p) { for (const e of fs.readdirSync(p, { withFileTypes: true })) {
    const c = path.join(p, e.name);
    if (e.isDirectory()) chmodAll(c); else { try { fs.chmodSync(c, 0o644); } catch (_) {} }
  } })(PKG);

  // recursos del sistema de diseño (generados)
  emitBundle(path.join(PKG, "design-system"));

  // fuentes Space Grotesk
  const fdst = path.join(PKG, "assets", "fonts");
  fs.mkdirSync(fdst, { recursive: true });
  const fsrc = path.join(ROOT, "02_identidad-visual", "tipografia");
  for (const f of fs.readdirSync(fsrc).filter((x) => x.endsWith(".ttf"))) fs.copyFileSync(path.join(fsrc, f), path.join(fdst, f));

  // guía de diseño completa
  if (fs.existsSync(path.join(ROOT, "DESIGN.md"))) fs.copyFileSync(path.join(ROOT, "DESIGN.md"), path.join(PKG, "DESIGN.md"));

  // SKILL.md con frontmatter compatible con claude.ai (name <=64, description <=200)
  const orig = fs.readFileSync(path.join(SRC, "SKILL.md"), "utf8");
  const body = orig.replace(/^---[\s\S]*?---\n/, "").trim();
  const name = "FUCAI — Identidad de marca";
  let desc = "Identidad de marca FUCAI: paleta, tipografía Space Grotesk/Calibri, logo, voz y léxico ético (comunidades protagonistas). Aplícala a documentos, presentaciones, web y diseños de FUCAI.";
  if (desc.length > 200) desc = desc.slice(0, 197) + "...";
  const fm = "---\nname: " + name + "\ndescription: " + JSON.stringify(desc) + "\n---\n\n";
  const dsSection = "\n\n## Sistema de diseño (actualizaciones implementadas)\n\n" +
    "Este paquete incorpora el sistema de diseño FUCAI como fuente de verdad de los valores:\n" +
    "- **Valores de marca** (colores, tipografía, espaciado, radios, movimiento): `design-system/brand-constants.json` y `design-system/tokens.css` (variables CSS para web/AppSheet).\n" +
    "- **Plataforma de marca** (Misión, Visión, Valores, pilares): `design-system/brand-platform.md`.\n" +
    "- **Guía de diseño completa** (color, tipografía, logo, componentes, accesibilidad, voz, modo oscuro): `DESIGN.md`.\n" +
    "- **Fuentes Space Grotesk** (Regular/Medium/Bold): `assets/fonts/`.\n";
  // sobrescribir en el sitio (algunos sistemas/monturas no permiten desenlazar)
  try { fs.chmodSync(path.join(PKG, "SKILL.md"), 0o644); } catch (_) {}
  try { fs.rmSync(path.join(PKG, "SKILL.md"), { force: true }); } catch (_) {}
  fs.writeFileSync(path.join(PKG, "SKILL.md"), fm + body + dsSection + "\n");

  console.log("desc length:", desc.length, "(<=200:", desc.length <= 200, ")");
  return PKG;
}

/* ================================== main ================================= */
function main() {
  const brand = buildBrandConstants();
  console.log("\n=== build-skill — Sistema de Diseño FUCAI ===");
  console.log("Fuente de verdad:", path.relative(ROOT, T.tokensPath));
  console.log("\n[A] Constantes de marca resueltas desde tokens.json:");
  console.log("    color :", JSON.stringify(brand.color));
  console.log("    font  :", JSON.stringify(brand.font));
  console.log("    sizePt:", JSON.stringify(brand.sizePt));
  console.log("    ramp  :", JSON.stringify(brand.ramp));

  console.log("\n[B] Verificación de tablas [GEN] vs tokens:");
  const r = checkGenTables();
  console.log("    tablas verificadas: " + r.tablesChecked + " | celdas/filas verificadas: " + r.rowsChecked);
  if (r.issues.length) r.issues.forEach((i) => console.log("    ✗ " + i));
  else console.log("    ✓ todas las tablas [GEN] coinciden con los tokens");

  console.log("\n[B2] Contraste WCAG calculado vs tablas de contraste:");
  const rc = checkContrastTables();
  console.log("    tablas: " + rc.tablesChecked + " | pares fondo/texto verificados: " + rc.rowsChecked);
  if (rc.issues.length) rc.issues.forEach((i) => console.log("    ✗ " + i));
  else console.log("    ✓ todas las razones de contraste declaradas coinciden con el cálculo");

  console.log("\n[B3] Temas (03_tokens/temas/) vs tokens:");
  const rt = checkThemes();
  console.log("    temas verificados: " + rt.themesChecked + " (claves idénticas, paleta pura, claro = base, tienda/naane = claro)");
  if (rt.issues.length) rt.issues.forEach((i) => console.log("    ✗ " + i));
  else console.log("    ✓ los temas están en sincronía con los tokens");

  console.log("\n[B4] Implementación web (Squarespace) vs paleta:");
  const rw = checkWebCss();
  console.log("    archivos: " + rw.filesChecked + " | hex verificados: " + rw.hexChecked +
    " | regiones [TOKENS] sin literales: " + (rw.regionsChecked || 0));
  if (rw.issues.length) rw.issues.forEach((i) => console.log("    ✗ " + i));
  else console.log("    ✓ todos los hex del CSS/HTML pertenecen a la paleta");

  console.log("\n[B6] Escala web derivada y scope por plataforma:");
  const rs = checkScaleAndScope();
  console.log("    roles de escala: " + rs.rolesChecked + " (ningún rol < " + MIN_ROLE_PX +
    " px, cuerpo = base, hay paso display) | hojas con unidad verificadas: " + rs.leavesChecked);
  if (rs.issues.length) rs.issues.forEach((i) => console.log("    ✗ " + i));
  else console.log("    ✓ la escala cumple sus restricciones y cada token respeta su scope");

  console.log("\n[B7] Cadena de la taxonomía (componente → semántico → primitivo):");
  const rk = checkChain();
  console.log("    tokens: " + rk.leavesChecked + " | alias resueltos: " + rk.aliasesChecked);
  if (rk.issues.length) rk.issues.forEach((i) => console.log("    \u2717 " + i));
  else console.log("    \u2713 ningún hex fuera de color.* y cada nivel referencia al que le toca");

  console.log("\n[B8] Ventana de serie de las rampas, por tema:");
  const rr = checkRampSeries();
  for (const [theme, byRamp] of Object.entries(rr.computed))
    console.log("    " + theme.padEnd(18) + "(" + rr.surfaces[theme] + "): " +
      Object.entries(byRamp).map(([n, t]) => n + " " + t).join(" \u00b7 "));
  if (rr.issues.length) rr.issues.forEach((i) => console.log("    \u2717 " + i));
  else console.log("    \u2713 lo declarado en color.md coincide con el cálculo (" + rr.rowsChecked + " celdas)");

  console.log("\n[B9] Alcance de pantalla (los generadores de impresión no leen grupos de UI):");
  const rp = checkScreenScope();
  console.log("    generadores revisados: " + rp.filesChecked + " | grupos vigilados: " + SCREEN_ONLY_GROUPS.join(", "));
  if (rp.issues.length) rp.issues.forEach((i) => console.log("    \u2717 " + i));
  else console.log("    \u2713 docx, pptx y xlsx siguen planos");

  console.log("\n[B10] Anillo de foco contra todas las superficies y rellenos:");
  const rf = checkFocusRing();
  console.log("    anillo base: " + rf.ring + " | pares verificados: " + rf.pairsChecked +
    " (umbral " + FOCUS_MIN + ":1, WCAG 2.2)");
  if (rf.issues.length) rf.issues.forEach((i) => console.log("    \u2717 " + i));
  else console.log("    \u2713 el anillo alcanza el umbral en toda superficie donde se usa");

  console.log("\n[B11] Colores de estado (el éxito no es verde; nunca solo color):");
  const rst = checkStates();
  console.log("    estados: " + rst.keys.length + " | comprobaciones de color: " + rst.pairsChecked +
    " (ningún verde, >= " + STATE_MIN + ":1 contra el lienzo de cada tema, forma y palabra declaradas)");
  if (rst.issues.length) rst.issues.forEach((i) => console.log("    \u2717 " + i));
  else console.log("    \u2713 ningún estado se tiñe de verde y todos declaran forma y palabra");

  const allIssues = [].concat(r.issues, rc.issues, rt.issues, rw.issues, rs.issues, rk.issues, rr.issues, rp.issues, rf.issues, rst.issues);

  if (PACKAGE) {
    const pkg = packageSkill();
    console.log("\n[A] skill empaquetado en:", path.relative(ROOT, pkg));
  } else if (WRITE) {
    const files = emitBundle();
    console.log("\n[A] dist/skill/ emitido:", files.join(", "));
    if (writeSquarespaceRoot())
      console.log("[A] bloque :root regenerado en 04_componentes/web/squarespace/fucai-custom.css");
  } else {
    console.log("\n(usa --write para emitir dist/skill/ · --package para empaquetar el skill)");
  }
  console.log("=== fin ===\n");
  return allIssues.length ? 1 : 0;
}

if (require.main === module) process.exit(main());
module.exports = { buildBrandConstants, checkGenTables, checkContrastTables, checkThemes, checkWebCss, checkScaleAndScope, checkChain, checkRampSeries, seriesWindow, checkScreenScope, checkFocusRing, checkStates, squarespaceRootBlock, writeSquarespaceRoot, emitBundle, GEN_TARGETS };
