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
 *   [B] VERIFICAR que las tablas marcadas <!-- [GEN] ... --> de las capas 02/04/06 sigan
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
  if (typeof v === "number") return String(v); // ratios de social.marca.*, print.resolucion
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
  "DESIGN.md",
  "02_identidad-visual/color.md",
  "02_identidad-visual/tipografia.md",
  "02_identidad-visual/espaciado-y-layout.md",
  "02_identidad-visual/forma-y-profundidad.md",
  "02_identidad-visual/movimiento.md",
  "06_accesibilidad/estandar-accesibilidad.md",
  "04_componentes/email/sistema-de-correo.md",
  "skill/fucai-branding/references/email.md",
  "02_identidad-visual/ilustracion-editorial.md",
  "04_componentes/cartografia/README.md",
  "04_componentes/social/formatos.md",
  "skill/fucai-branding/references/color-system.md",
];
const GEN_RE = /\[GEN\][^\n]*tokens\.json/;
const TOKEN_REF = /`((?:color|surface|brand|accent|text|font|space|layout|docx|pptx|appsheet|email|state|carto|dataviz|radius|elevation|motion|social|print)\.[A-Za-z0-9_.\-]+)`/g;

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
      if (/^#{1,6}\s/.test(line)) { marker = null; continue; } // el marcador no cruza titulares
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
const CONTRAST_TARGETS = ["GUIA-RAPIDA.md", "DESIGN.md", "02_identidad-visual/color.md", "06_accesibilidad/estandar-accesibilidad.md"];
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

/* ========= [B4] CSS/HTML de Squarespace: solo hex de la paleta ============ */
const WEB_IMPL_DIR = path.join(ROOT, "04_componentes", "web", "squarespace");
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
  return { issues, filesChecked, hexChecked };
}

/* ====== [B5] documentación: todo hex escrito a mano ∈ tokens ============== */
// Un `.md` puede citar un color ajeno (una submarca, un contraejemplo, un valor que
// se está corrigiendo). Para eso existe el escape explícito, que vale hasta el
// siguiente titular:  <!-- paleta-libre: motivo -->
const LIBRE_RE = /<!--\s*paleta-libre:/;
function checkDocHex() {
  const issues = [];
  let filesChecked = 0, hexChecked = 0, exentos = 0;
  const palette = new Set(Object.keys(T.leaves)
    .map((k) => T.resolve(T.leaves[k]))
    .filter((v) => typeof v === "string" && /^#[0-9a-fA-F]{6}$/.test(v))
    .map((v) => v.toUpperCase()));
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return /node_modules|^dist$|^\.git$/.test(e.name) ? [] : walk(full);
    return e.name.endsWith(".md") ? [full] : [];
  });
  for (const full of walk(ROOT)) {
    const rel = path.relative(ROOT, full);
    filesChecked++;
    let libre = false;
    for (const line of fs.readFileSync(full, "utf8").split("\n")) {
      if (LIBRE_RE.test(line)) { libre = true; continue; }
      if (/^#{1,6}\s/.test(line)) { libre = false; }
      for (const m of line.matchAll(/#([0-9a-fA-F]{6})\b/g)) {
        const hex = "#" + m[1].toUpperCase();
        if (libre) { exentos++; continue; }
        hexChecked++;
        if (!palette.has(hex)) issues.push(rel + ": " + hex + " no corresponde a ningún token (¿deriva, o falta el escape `paleta-libre`?)");
      }
    }
  }
  return { issues, filesChecked, hexChecked, exentos };
}

/* ===== [B12] formatos de red: toda medida con fuente, fecha y estado ====== */
// Las medidas de una red social NO son decisiones de FUCAI: son hechos de una
// plataforma ajena, y caducan sin avisar. El repositorio ya traía nueve tamaños
// en prosa (`references/canva.md`) sin una sola fuente, y al comprobarlos el
// 2026-12-03 resultó que el feed vertical llevaba años desactualizado: Meta
// recomienda 1440 x 1800, no 1080 x 1350.
//
// Esta verificación convierte en mecánica la regla «las medidas de plataforma
// caducan». Tres comprobaciones, dos niveles de severidad:
//
//   FALLA  1. Todo `social.formato.*` declara $extensions.fucai con `fuente`
//             (URL), `verificado` (fecha ISO) y `estado`.
//   FALLA  2. `estado` es `verificado` o `por-confirmar`, y la fecha es real y
//             no está en el futuro.
//   AVISA  3. La fecha pasa de doce meses, o el estado sigue `por-confirmar`.
//
// El aviso no rompe el build a propósito: una medida caducada no es un error de
// quien abre el PR de hoy, es trabajo de mantenimiento que hay que VER.
const FORMAT_PREFIX = "social.formato.";
const MESES_CADUCIDAD = 12;
function checkSocialFormats() {
  const issues = [], warns = [];
  // Nombres de formato = el segmento que sigue a social.formato.
  const formatos = [...new Set(Object.keys(T.flat)
    .filter((k) => k.startsWith(FORMAT_PREFIX))
    .map((k) => k.slice(FORMAT_PREFIX.length).split(".")[0]))].sort();
  if (!formatos.length) return { issues: ["tokens.json: no hay ningún `social.formato.*`"], warns, formatos };

  const hoy = new Date();
  for (const f of formatos) {
    const ruta = FORMAT_PREFIX + f;
    const ext = T.extensions(ruta);
    if (!ext) { issues.push("tokens.json: `" + ruta + "` no declara $extensions.fucai (fuente, verificado, estado)"); continue; }

    if (!ext.fuente || !/^https?:\/\//.test(String(ext.fuente)))
      issues.push("tokens.json: `" + ruta + "` no declara una `fuente` con URL de la documentación oficial");

    const fecha = String(ext.verificado || "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
      issues.push("tokens.json: `" + ruta + "` no declara `verificado` como fecha AAAA-MM-DD");
    } else {
      const d = new Date(fecha + "T00:00:00Z");
      if (isNaN(d.getTime())) issues.push("tokens.json: `" + ruta + "`: `verificado` = \"" + fecha + "\" no es una fecha real");
      else if (d > hoy) issues.push("tokens.json: `" + ruta + "`: `verificado` = \"" + fecha + "\" está en el futuro");
      else {
        const meses = (hoy - d) / (1000 * 60 * 60 * 24 * 30.44);
        if (meses > MESES_CADUCIDAD)
          warns.push("`" + ruta + "`: verificado hace " + Math.floor(meses) + " meses (" + fecha +
            "). Vuelve a comprobarlo en " + ext.fuente);
      }
    }

    if (!["verificado", "por-confirmar"].includes(String(ext.estado)))
      issues.push("tokens.json: `" + ruta + "`: `estado` debe ser \"verificado\" o \"por-confirmar\", y dice \"" + ext.estado + "\"");
    else if (ext.estado === "por-confirmar")
      warns.push("`" + ruta + "`: sigue [POR CONFIRMAR] — la medida es una recomendación de FUCAI, no un dato verificado de la plataforma");

    // La geometría tiene que cerrar: ancho y alto existen y son px.
    for (const lado of ["ancho", "alto"]) {
      const v = T.flat[ruta + "." + lado];
      if (!isObj(v) || !("value" in v)) { issues.push("tokens.json: `" + ruta + "." + lado + "` falta o no es una dimensión"); continue; }
      if (v.unit !== "px") issues.push("tokens.json: `" + ruta + "." + lado + "` está en " + v.unit + " y un lienzo de pantalla se mide en px");
    }
    // Las zonas seguras son fracciones, no píxeles: 0 <= z < 1 y no se solapan.
    const za = T.flat[ruta + ".zonaSegura.arriba"], zb = T.flat[ruta + ".zonaSegura.abajo"];
    for (const [n, z] of [["arriba", za], ["abajo", zb]]) {
      if (typeof z !== "number") { issues.push("tokens.json: `" + ruta + ".zonaSegura." + n + "` falta o no es un número"); continue; }
      if (z < 0 || z >= 1) issues.push("tokens.json: `" + ruta + ".zonaSegura." + n + "` = " + z + " — es una FRACCIÓN del alto, entre 0 y 1");
    }
    if (typeof za === "number" && typeof zb === "number" && za + zb >= 1)
      issues.push("tokens.json: `" + ruta + "`: las zonas seguras suman " + (za + zb) + " y no dejan lienzo utilizable");
  }

  // Las fracciones de marca también son fracciones.
  for (const k of Object.keys(T.flat).filter((x) => x.startsWith("social.marca."))) {
    const v = T.flat[k];
    if (typeof v !== "number" || v <= 0 || v >= 1)
      issues.push("tokens.json: `" + k + "` = " + v + " — es una FRACCIÓN del lienzo, entre 0 y 1 (ver la nota del grupo)");
  }

  // La tabla de equivalencias en píxeles NO se escribe a mano: se calcula aquí y
  // se compara contra la que está publicada. Es lo que impide que alguien cambie
  // una fracción y deje la tabla del documento contando otra cosa.
  const ETIQUETA = { vertical: "Vertical", cuadrado: "Cuadrado", completo: "Completo", enlace: "Enlace" };
  const rel = "04_componentes/social/formatos.md";
  const p = path.join(ROOT, rel);
  if (!fs.existsSync(p)) {
    issues.push(rel + ": ARCHIVO FALTANTE (es el consumidor de social.*)");
  } else {
    const bloque = fs.readFileSync(p, "utf8").split("[B12] equivalencias")[1];
    if (!bloque) issues.push(rel + ": falta la tabla marcada `[B12] equivalencias`");
    else {
      const logoR = T.flat["social.marca.logoMinAncho"], textoR = T.flat["social.marca.textoMin"], margenR = T.flat["social.marca.margen"];
      for (const f of formatos) {
        const a = T.flat[FORMAT_PREFIX + f + ".ancho"], h = T.flat[FORMAT_PREFIX + f + ".alto"];
        if (!isObj(a) || !isObj(h)) continue;
        const corto = Math.min(a.value, h.value);
        const want = [Math.round(a.value * logoR), Math.round(a.value * textoR), Math.round(corto * margenR)];
        const fila = bloque.split("\n").find((l) => l.trim().startsWith("| " + (ETIQUETA[f] || f)));
        if (!fila) { issues.push(rel + ": la tabla de equivalencias no tiene fila para «" + (ETIQUETA[f] || f) + "»"); continue; }
        const got = fila.split("|").slice(2, 5).map((c) => parseInt(c.replace(/\D/g, ""), 10));
        if (got.join(",") !== want.join(","))
          issues.push(rel + ": equivalencias de «" + (ETIQUETA[f] || f) + "» dicen " + got.join("/") +
            " px y el cálculo da " + want.join("/") + " px (logo/texto/margen)");
      }
    }
  }
  return { issues, warns, formatos };
}

/* ===== [B13] fichas de redes: sin medidas sueltas y sin formatos fantasma == */
// La deriva de las medidas de red no entró por los tokens: entró por la prosa.
// Nueve tamaños repartidos en siete archivos, cada uno escrito a mano, ninguno
// con fuente, y el principal desactualizado. Mientras se puedan escribir a mano,
// volverán.
//
// Tres comprobaciones sobre las fichas de redes:
//
//   1. Ningún par de píxeles escrito a mano (`1080×1350`) que no corresponda a
//      un lienzo declarado en `social.formato.*`. Escape explícito para los
//      contraejemplos, igual que el `paleta-libre` de [B5], y válido hasta el
//      siguiente titular:   <!-- medidas-libres: motivo -->
//   2. Todo `social.formato.X` citado en la prosa EXISTE en los tokens. Un
//      enlace a un lienzo fantasma es peor que ninguno.
//   3. Cada ficha cita al menos un lienzo. Una ficha de pieza que no dice en qué
//      lienzo se compone deja la decisión a quien abra Canva.
const SOCIAL_DIR = path.join(ROOT, "04_componentes", "social");
const SOCIAL_EXTRA = ["skill/fucai-branding/references/canva.md", "skill/fucai-branding/references/redes.md"];
const FICHAS_CON_LIENZO = ["post.md", "story.md", "carrusel.md", "plantillas.md", "formatos.md"];
const LIBRES_RE = /<!--\s*medidas-libres:/;
const PX_PAIR = /(\d{3,4})\s*[x×]\s*(\d{3,4})/g;
const FORMATO_REF = /social\.formato\.([A-Za-z0-9_]+)/g;

function checkSocialDocs() {
  const issues = [];
  let filesChecked = 0, pairsChecked = 0, exentos = 0;

  const formatos = new Set(Object.keys(T.flat)
    .filter((k) => k.startsWith(FORMAT_PREFIX))
    .map((k) => k.slice(FORMAT_PREFIX.length).split(".")[0]));
  // Pares legítimos: los (ancho, alto) que de verdad declara un lienzo.
  const declarados = new Set();
  for (const f of formatos) {
    const a = T.flat[FORMAT_PREFIX + f + ".ancho"], h = T.flat[FORMAT_PREFIX + f + ".alto"];
    if (isObj(a) && isObj(h)) declarados.add(a.value + "x" + h.value);
  }

  const walk = (dir) => fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : (e.name.endsWith(".md") ? [full] : []);
  }) : [];
  const archivos = walk(SOCIAL_DIR).concat(SOCIAL_EXTRA.map((r) => path.join(ROOT, r)).filter((p) => fs.existsSync(p)));

  for (const full of archivos) {
    const rel = path.relative(ROOT, full).split(path.sep).join("/");
    filesChecked++;
    const src = fs.readFileSync(full, "utf8");
    let libre = false;
    for (const line of src.split("\n")) {
      if (LIBRES_RE.test(line)) { libre = true; continue; }
      if (/^#{1,6}\s/.test(line)) libre = false;
      for (const m of line.matchAll(PX_PAIR)) {
        const par = m[1] + "x" + m[2];
        if (libre) { exentos++; continue; }
        pairsChecked++;
        if (!declarados.has(par))
          issues.push(rel + ": medida suelta " + m[1] + "×" + m[2] +
            " — no es ningún lienzo de `social.formato.*` (usa el token, o el escape `medidas-libres` si es un contraejemplo)");
      }
      for (const m of line.matchAll(FORMATO_REF)) {
        if (!formatos.has(m[1]))
          issues.push(rel + ": cita `social.formato." + m[1] + "`, que no existe en tokens.json");
      }
    }
    if (FICHAS_CON_LIENZO.includes(path.basename(full)) && !FORMATO_REF.test(src))
      issues.push(rel + ": no cita ningún `social.formato.*` — toda ficha de pieza dice en qué lienzo se compone");
    FORMATO_REF.lastIndex = 0;
  }
  return { issues, filesChecked, pairsChecked, exentos };
}

/* ===== [B14] el espejo del skill no contradice a su documento fuente ====== */
// `skill/fucai-branding/` es un ESPEJO de la autoridad de marca, no una segunda
// fuente. Pero un espejo que se edita a mano se desincroniza, y en este
// repositorio ya pasó: `references/subbrands.md` sigue diciendo que Tienda FUCAI
// usa «subpaleta extendida (terracota, ocre…)», cuando `03_tokens/taxonomia.md`
// registra que esa subpaleta SE DESCARTÓ por decisión del dueño de marca en
// 2026-06. Nadie lo vio durante meses porque nada lo miraba.
//
// Esto lo mira. Por cada par (documento fuente, espejo en el skill) se declaran
// las FRASES INVARIANTES: reglas duras que, si están en uno, tienen que estar en
// el otro. Si alguien edita un lado y olvida el otro, el build falla y dice cuál.
//
// No es un diff: los dos documentos tienen registros distintos a propósito —el
// de la capa 02 narra y el del skill resume—. Lo que no pueden es contradecirse
// en la regla.
const ESPEJOS = [
  {
    fuente: "02_identidad-visual/fotografia.md",
    espejo: "skill/fucai-branding/references/photography.md",
    frases: [
      "banco de imágenes autorizado",
      "chequeo de selección",
      "nunca para que diga otra cosa",
      "la lengua en que la persona piensa",
      "geolocalización en los metadatos",
    ],
  },
  {
    // Un espejo puede condensar VARIOS documentos fuente: `redes.md` resume las
    // reglas transversales de formatos.md y el juego de plantillas de plantillas.md.
    fuente: ["04_componentes/social/formatos.md", "04_componentes/social/plantillas.md"],
    espejo: "skill/fucai-branding/references/redes.md",
    frases: [
      "no por sus carencias",
      "nunca tapar un rostro",
      "un elemento focal por pieza",
      "titular suelto",
    ],
  },
  {
    fuente: "04_componentes/social/carrusel.md",
    espejo: "skill/fucai-branding/references/canva.md",
    frases: [
      "imágenes generadas por ia",
      "verde solo territorio",
      "social.formato.vertical",
    ],
  },
];
// Normaliza para comparar REGLAS, no formato: sin énfasis de markdown, sin
// acentos de teclado distintos, espacios colapsados, todo en minúscula.
const plano = (s) => String(s)
  .toLowerCase()
  .replace(/[*_`]/g, "")
  .replace(/\s+/g, " ");

function checkEspejos() {
  const issues = [];
  let paresChecked = 0, frasesChecked = 0;
  for (const e of ESPEJOS) {
    const fuentes = Array.isArray(e.fuente) ? e.fuente : [e.fuente];
    const faltan = fuentes.filter((f) => !fs.existsSync(path.join(ROOT, f)));
    if (faltan.length) { faltan.forEach((f) => issues.push(f + ": ARCHIVO FALTANTE (documento fuente)")); continue; }
    const pe = path.join(ROOT, e.espejo);
    if (!fs.existsSync(pe)) { issues.push(e.espejo + ": ARCHIVO FALTANTE (espejo del skill)"); continue; }
    paresChecked++;
    const nombreFuente = fuentes.join(" + ");
    // La fuente es el conjunto: una regla puede vivir en cualquiera de ellos.
    const sf = plano(fuentes.map((f) => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n"));
    const se = plano(fs.readFileSync(pe, "utf8"));
    for (const frase of e.frases) {
      frasesChecked++;
      const f = plano(frase);
      const enFuente = sf.includes(f), enEspejo = se.includes(f);
      if (enFuente && !enEspejo)
        issues.push(e.espejo + ': le falta la regla "' + frase + '", que sí está en ' + nombreFuente + " (el espejo se quedó atrás)");
      else if (!enFuente && enEspejo)
        issues.push(nombreFuente + ': le falta la regla "' + frase + '", que sí está en ' + e.espejo + " (el espejo se adelantó: la fuente manda)");
      else if (!enFuente && !enEspejo)
        issues.push('la regla "' + frase + '" ya no está en ninguno de los dos — si se retiró a propósito, quítala de ESPEJOS en build-skill.js');
    }
  }
  return { issues, paresChecked, frasesChecked };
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
  const spaceVars = pick("space.").map((k) => cssVar("space-" + k.split(".")[1], T.flat[k]));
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
  console.log("    archivos: " + rw.filesChecked + " | hex verificados: " + rw.hexChecked);
  if (rw.issues.length) rw.issues.forEach((i) => console.log("    ✗ " + i));
  else console.log("    ✓ todos los hex del CSS/HTML pertenecen a la paleta");

  console.log("\n[B5] Documentación (.md) vs tokens — todo hex escrito a mano:");
  const rd = checkDocHex();
  console.log("    archivos: " + rd.filesChecked + " | hex verificados: " + rd.hexChecked +
              " | exentos con `paleta-libre`: " + rd.exentos);
  if (rd.issues.length) rd.issues.forEach((i) => console.log("    ✗ " + i));
  else console.log("    ✓ todo hex de la documentación corresponde a un token");

  console.log("\n[B12] Formatos de red — fuente, fecha de verificación y vigencia:");
  const rf = checkSocialFormats();
  console.log("    formatos verificados: " + rf.formatos.length + " (" + rf.formatos.join(", ") + ")");
  if (rf.issues.length) rf.issues.forEach((i) => console.log("    ✗ " + i));
  else console.log("    ✓ todo formato declara fuente, fecha y estado, y su geometría cierra");
  rf.warns.forEach((w) => console.log("    ⚠ " + w));

  console.log("\n[B13] Fichas de redes — sin medidas sueltas, sin lienzos fantasma:");
  const rs = checkSocialDocs();
  console.log("    archivos: " + rs.filesChecked + " | pares de píxeles verificados: " + rs.pairsChecked +
              " | exentos con `medidas-libres`: " + rs.exentos);
  if (rs.issues.length) rs.issues.forEach((i) => console.log("    ✗ " + i));
  else console.log("    ✓ ninguna medida escrita a mano; todo lienzo citado existe");

  console.log("");
  console.log("[B14] Espejo del skill vs documento fuente:");
  const re_ = checkEspejos();
  console.log("    pares verificados: " + re_.paresChecked + " | reglas invariantes: " + re_.frasesChecked);
  if (re_.issues.length) re_.issues.forEach((i) => console.log("    ✗ " + i));
  else console.log("    ✓ el espejo del skill no contradice a su fuente");

  const allIssues = [].concat(r.issues, rc.issues, rt.issues, rw.issues, rd.issues, rf.issues, rs.issues, re_.issues);

  if (PACKAGE) {
    const pkg = packageSkill();
    console.log("\n[A] skill empaquetado en:", path.relative(ROOT, pkg));
  } else if (WRITE) {
    const files = emitBundle();
    console.log("\n[A] dist/skill/ emitido:", files.join(", "));
  } else {
    console.log("\n(usa --write para emitir dist/skill/ · --package para empaquetar el skill)");
  }
  console.log("=== fin ===\n");
  return allIssues.length ? 1 : 0;
}

if (require.main === module) process.exit(main());
module.exports = { buildBrandConstants, checkGenTables, checkDocHex, checkContrastTables, checkThemes, checkWebCss, checkSocialFormats, checkSocialDocs, checkEspejos, emitBundle, GEN_TARGETS };
