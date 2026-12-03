/**
 * check-compat.js — Prueba mecánica de las reglas 2 y 3 del sistema.
 * =============================================================================
 * Regla 2 (compatibilidad hacia atrás): ningún token existente se renombra ni se
 * borra. Regla 3 (los documentos impresos no cambian): las escalas en pt se
 * quedan como están.
 *
 * Cómo: `03_tokens/compat/tokens-vX.Y.Z.json` guarda la instantánea de TODOS los
 * tokens ya resueltos (clave → valor final) de una versión publicada. Este script
 * recarga tokens.json, resuelve otra vez y exige que **toda clave de la
 * instantánea siga existiendo y resuelva al mismo valor**. Las claves nuevas no
 * son un error: añadir es MINOR, cambiar o quitar es MAJOR.
 *
 *   node scripts/check-compat.js            # verifica contra la última instantánea
 *   node scripts/check-compat.js --snapshot # escribe la instantánea de la versión actual
 * =============================================================================
 */
const fs = require("fs");
const path = require("path");
const T = require("./lib/tokens.js");

const ROOT = path.join(__dirname, "..");
const DIR = path.join(ROOT, "03_tokens", "compat");

const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
function deep(v) {
  v = T.resolve(v);
  if (isObj(v)) { const o = {}; for (const k of Object.keys(v)) o[k] = deep(v[k]); return o; }
  if (Array.isArray(v)) return v.map(deep);
  return v;
}
function resolvedFlat() {
  const out = {};
  for (const k of Object.keys(T.flat).sort()) out[k] = deep(T.flat[k]);
  return out;
}

// Instantáneas disponibles, ordenadas por versión semántica.
function snapshots() {
  if (!fs.existsSync(DIR)) return [];
  return fs.readdirSync(DIR).filter((f) => /^tokens-v\d+\.\d+\.\d+\.json$/.test(f))
    .sort((a, b) => {
      const n = (s) => s.match(/(\d+)\.(\d+)\.(\d+)/).slice(1, 4).map(Number);
      const [A, B] = [n(a), n(b)];
      return A[0] - B[0] || A[1] - B[1] || A[2] - B[2];
    });
}

function check() {
  const now = resolvedFlat();
  const files = snapshots();
  const issues = [];
  let keysChecked = 0;
  if (!files.length) issues.push("03_tokens/compat/: no hay ninguna instantánea de referencia");
  for (const f of files) {
    const before = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));
    const ver = f.replace(/^tokens-|\.json$/g, "");
    for (const [k, v] of Object.entries(before)) {
      keysChecked++;
      if (!(k in now)) { issues.push(ver + ": la clave `" + k + "` DESAPARECIÓ (regla 2: no se borra ni se renombra)"); continue; }
      const a = JSON.stringify(v), b = JSON.stringify(now[k]);
      if (a !== b) issues.push(ver + ": `" + k + "` resolvía a " + a + " y ahora resuelve a " + b + " (reglas 2 y 3: ningún valor existente cambia)");
    }
  }
  const added = files.length
    ? Object.keys(now).filter((k) => !(k in JSON.parse(fs.readFileSync(path.join(DIR, files[files.length - 1]), "utf8"))))
    : [];
  return { issues, keysChecked, added, files };
}

function main() {
  if (process.argv.includes("--snapshot")) {
    const ver = (T.meta || {}).version || "0.0.0";
    const out = path.join(DIR, "tokens-v" + ver + ".json");
    fs.mkdirSync(DIR, { recursive: true });
    fs.writeFileSync(out, JSON.stringify(resolvedFlat(), null, 2) + "\n");
    console.log("instantánea escrita:", path.relative(ROOT, out));
    return 0;
  }
  const r = check();
  console.log("\n=== check-compat — compatibilidad hacia atrás de los tokens ===");
  console.log("instantáneas: " + (r.files.join(", ") || "—"));
  console.log("claves verificadas: " + r.keysChecked + " | claves nuevas desde la última: " + r.added.length);
  if (r.added.length) console.log("    + " + r.added.join("\n    + "));
  if (r.issues.length) { r.issues.forEach((i) => console.log("    ✗ " + i)); console.log("=== fin: INCOMPATIBLE ===\n"); return 1; }
  console.log("    ✓ toda clave previa existe y resuelve al mismo valor");
  console.log("=== fin ===\n");
  return 0;
}

if (require.main === module) process.exit(main());
module.exports = { check, resolvedFlat };
