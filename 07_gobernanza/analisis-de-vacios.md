# Análisis detallado de vacíos — Sistema de Diseño FUCAI

**Fecha:** 2026-06-25 · **Estado del repo:** `v1.7.0` + commit `672e9a3` (migración a Git LFS).
Búsqueda exhaustiva de huecos: no solo los marcadores `[Pendiente]`/`[POR CONFIRMAR]`
(38 en 24 archivos), sino inconsistencias, dependencias ausentes, deuda técnica y de
proceso. Severidad: **A** alto · **M** medio · **B** bajo. Tipo: **decisión** (humana
de FUCAI) · **deuda** (técnica, implementable).

> **Actualización 2026-12-03 — v1.9.0, mejoras inspiradas en Astryx 0.7.17 (MIT).**
> **Cerrados:** ✅ tipografía web H1–H6 + escala en rem/px, generada por fórmula
> (§3) · ✅ grilla y breakpoints, en lo que era tokenizable (§3) · ✅ data-viz en
> modo oscuro (§3) · ✅ la nota «Sin CI» de §7, que ya no era cierta.
> **Nuevos marcadores `[POR CONFIRMAR]`** registrados en §9, al final.
> ✅ **Resuelto también: los colores de estado** (§3), que eran lo único que
> bloqueaba la Entrega B. La decisión difícil —el éxito **no** es verde— queda
> tomada, razonada y, sobre todo, **verificada**: `[B11]` falla si alguien tiñe de
> verde un estado en cualquier tema.

> **Actualización 2026-06-25 (pendiente de commit).** Resueltos con información oficial
> de FUCAI y trabajo técnico: ✅ posicionamiento, arquetipo y personalidad de marca
> (`plataforma-de-marca.md`) · ✅ audiencias — 3 grupos oficiales (`audiencias.md`) ·
> ✅ narrativa, diferenciadores, lucha y pitch · ✅ dependencia `naane-branding`
> (copiada a `skill/naane-branding/`) · ✅ CI (`.github/workflows/ci.yml`) · ✅ tokens
> reservados documentados. **Siguen abiertos:** builders docx, QA pptx/xlsx, logo
> mono/SVG/tamaño mín., iconos, colores de estado, H4–H6/rem, grilla/breakpoints,
> alineación de léxico de textos oficiales, política de localización, LICENSE, URL del repo.

## 0. Git / LFS / versión (proceso)

- ✅ **Git LFS quedó activo:** los 16 binarios (logos, fuentes, plantillas) están como
  punteros LFS y todos los cubre `.gitattributes`. Cierra una deuda previa.
- **(B · deuda)** El commit `672e9a3` ("descripción del cambio") **no sigue** la
  convención de commits de `CONTRIBUTING.md`, **no subió versión** (sigue 1.7.0), **no
  tiene tag** ni entrada en `CHANGELOG.md`. → versionar/etiquetar y registrar el cambio.
- **(B · deuda)** Verificar que el **remoto/host soporte LFS** al hacer `push` (GitHub
  lo soporta; otros host pueden requerir configuración/cuota).

## 1. Capa estratégica (01_fundamentos)

- **(A · decisión)** **Posicionamiento formal** (declaración "Para X, FUCAI es Y que
  Z"), **arquetipo de marca** y **enunciado de personalidad** de una frase: siguen como
  `[Pendiente]` en `plataforma-de-marca.md`. Misión/Visión/Valores ya están.
- **(M · decisión)** **Perfiles de audiencia detallados** (necesidades, canales,
  objeciones) en `audiencias.md`: hoy es síntesis, no investigación de públicos.

## 2. Lenguaje y voz (05_contenido-lenguaje)

- **(M · decisión)** **"familias acompañadas"**: término solicitado pero **no aparece
  verbatim** en el skill ni en el repo; confirmar si reemplaza o convive con
  "comunidades participantes/protagonistas". (En `DESIGN.md` y léxico.)
- **(M · decisión)** **Política de localización**: qué piezas se traducen y a qué
  lenguas (Wayuunaiki u otras), flujo y responsables (`localizacion.md`).
- **(B · decisión)** Convenciones de **puntuación** (comillas «» vs " ") en `guia-editorial.md`.
- **(B · decisión)** **Catálogos de microcopy** validados (formularios reales,
  mensajes de error definitivos) en `microcopy.md`.
- **(B · decisión)** Ampliación del **glosario** por términos de proyecto (`lexico-institucional.md`).

## 3. Identidad visual (02_identidad-visual)

- **(M · deuda)** **Logo:** falta la **versión monocromática (negra)**, el **tamaño
  mínimo** (mm/px) y el **formato vectorial (SVG)** — hoy solo hay PNG.
- **(M · deuda)** **Iconografía:** la carpeta `iconos/` está **vacía** (solo `.gitkeep`);
  faltan la **grilla de construcción**, los tamaños estándar y la **librería de `.svg`**.
- ✅ **RESUELTO 2026-12-03 — Colores de estado.** Cuatro tokens semánticos:
  `state.success` (negro, check), `state.pending` (gris borde, reloj),
  `state.attention` (naranja, triángulo) y `state.critical` (naranja oscuro,
  círculo con aspa), con su equivalente invertido en el tema oscuro. La paleta no
  gana ningún color: los cuatro referencian primitivos que ya existían, así que
  el rojo y el azul genéricos siguen fuera.
  **El éxito no es verde**, y esa es la decisión que importa. El verde es
  exclusivo de territorio por regla del Manual v1.1, y en las apps de FUCAI ambas
  cosas conviven —un módulo de chagras tiene registros territoriales y registros
  aprobados—, así que teñir de verde un «aprobado» volvería ambiguo el color. El
  éxito se afirma en negro con un check: el principio es que **FUCAI no celebra
  con color, colorea lo que pide atención**. No cuesta nada porque el estado ya
  debía comunicarse con forma y palabra por accesibilidad.
  `[B11]` hace cumplir las dos reglas: ningún estado es verde en ningún tema, y
  todos declaran forma y palabra. Ver `02_identidad-visual/color.md`.
  **Desbloquea la Fase 7 de la Entrega B** (registro semántico de íconos). Las
  sombras internas de estado siguen fuera, pero ya no por falta de tokens: por
  falta de consumidor (ver `02_identidad-visual/forma-y-profundidad.md`).
- ✅ **RESUELTO 2026-12-03 — Tipografía web (H4–H6 y escala en rem/px).** La escala
  de pantalla se **deriva** de `font.scale` (base 16 px, razón 1,25, mapa rol →
  paso) y se publica como `font.size.web.*`: display, H1–H6, cuerpo, caption y
  footer, más interlineados por tramos. Ningún rol baja de 12 px y el cuerpo web
  es exactamente la base. Ver `02_identidad-visual/tipografia.md`; lo verifica
  `[B6]` y la paridad JS/Python, `scripts/check-parity.py`.
- ✅ **RESUELTO 2026-12-03 — Grilla y breakpoints, en lo que era tokenizable.** Se
  tokeniza lo único que FUCAI decide: `layout.breakpoint.compact` (640 px), el
  corte que ya usaba `bloque-cifras.html`. La grilla de columnas y los anchos de
  contenedor **no se tokenizan a propósito**: Squarespace 7.1 no expone
  breakpoints —el diseño móvil se hace por sección en Fluid Engine— y AppSheet
  tampoco; ambos quedan documentados como dato con su fuente en
  `02_identidad-visual/espaciado-y-layout.md`. Un token que nadie puede hacer
  cumplir es peor que ninguno.
- ✅ **RESUELTO 2026-12-03 — Espaciado de pantalla.** `space.web.*`, los mismos
  siete pasos en px sobre base 4. Importa porque 1 pt = 1,333 px y hasta ahora el
  único espaciado tokenizado estaba en pt.
- **(B · decisión)** **Ilustración:** sin set propio definido (`ilustracion.md`).
- **(B · decisión)** **Fotografía:** falta el **enlace al banco autorizado en Drive** y
  el formato de registro de consentimiento (`fotografia.md`).
- ✅ **RESUELTO 2026-12-03 — Data-viz en modo oscuro.** Y se resuelve con un
  hallazgo que conviene leer: **las rampas no necesitan hexes distintos en
  oscuro**. Los mismos veintiún primitivos funcionan sobre negro; lo que cambia
  con la superficie es cuántos pasos pueden llevar una serie, y eso es lo que
  nunca estuvo escrito. En claro son tres pasos por rampa; en oscuro, seis en
  naranja (2–6 en verde, 3–6 en neutral), porque una paleta cálida y clara rinde
  más contra fondo negro. Ver `02_identidad-visual/color.md`; lo recalcula `[B8]`
  en cada build. El specimen estrena un bloque oscuro renderizado desde
  `temas/oscuro.json` — el primer consumidor programático que tienen los temas.

## 4. Tokens (03_tokens)

- **(B · deuda)** **Tokens sin consumidor**: `accent.territorySoft`, `text.footer`,
  `docx.tableHeader.text`, `pptx.titleSlide.text`, `appsheet.accent` están definidos
  pero ningún generador ni documento los referencia. → conectarlos al motor o
  documentarlos como "reservados".
- **Aclaración (no es vacío):** las 21 entradas `dataviz.ramp.*` y los primitivos de
  paso de rampa (`naranja-medio`, `verde-oscuro`, etc.) **sí se consumen**
  programáticamente (vía `lib/tokens` → `RAMP_*` y `tokens.css`); no son huérfanos.

## 5. Motor y scripts (deuda técnica)

- **(M · deuda)** **Builders documentados pero no implementados** en `fucai_docx.js`:
  `actaHeader()`, `signatureTable()`, `chapterDivider()` (hoy se arman a mano).
- **(M · deuda)** **QA parcial:** `check_fucai.py` solo valida `.docx`; **no hay
  verificador** para `.pptx` ni `.xlsx`. Conviene precisarlo, porque induce a
  error: corrido sobre un `.pptx` o un `.xlsx` **no avisa de que no sabe
  analizarlos — falla**, porque su primera regla dura busca
  `word/document.xml`, que en esos formatos no existe. Quien lo use en la puerta
  de calidad de las tres plantillas verá dos fallos que no son defectos de las
  plantillas. Mientras no haya verificador propio, la comprobación equivalente
  para pptx/xlsx es que sus bytes no cambien respecto a `main`.
- **(B · deuda)** **Publicación del `.skill`** por Releases/CI desde `dist/skill/`:
  el empaquetado existe (`build-skill --package`), falta el disparador automático.

## 6. Co-branding (dependencia ausente)

- **(M · decisión/deuda)** El skill **`naane-branding`** se referencia en **8 archivos**
  (incl. `cobranding-naane.json`, `manual-de-logo.md`, `DESIGN.md`) pero **no está en el
  repo**. Quien use solo este repositorio no tiene las reglas de *lockup* AICS+NAANE ni
  los logos del consorcio. → **decidir:** copiar `naane-branding` al repo (como se hizo
  con `fucai-branding`) o declarar explícitamente la dependencia externa y dónde vive.

## 7. Infraestructura del repositorio (deuda)

- ✅ **CORREGIDO 2026-12-03 — la entrada «Sin CI» ya no era cierta** y llevaba meses
  en rojo sin serlo: `.github/workflows/ci.yml` existe desde junio de 2026 y la
  propia nota de cabecera de este documento lo daba por hecho. Hoy el CI corre, en
  cada push y cada PR: validez de `tokens.json`, compatibilidad hacia atrás contra
  la instantánea de la versión publicada, las nueve verificaciones de
  `build-skill.js` (`[GEN]`, `[B2]`, `[B3]`, `[B4]`, `[B6]`, `[B7]`, `[B8]`,
  `[B9]`, `[B10]`), la paridad entre los dos cargadores y el empaquetado del skill.
- **(M · deuda)** **Sin pruebas automatizadas** de los generadores (docx/pptx/xlsx) ni
  de la integridad de tokens/temas (hoy se valida a mano).
- **(B)** Falta un `LICENSE` explícito a nivel de repo (package.json dice `UNLICENSED`;
  las fuentes Space Grotesk son OFL, documentado en `FUENTES.md`).

## 8. Submarca Tienda (no es vacío)

`tienda-fucai.json` usa la paleta FUCAI por decisión del dueño de marca; la ausencia de
subpaleta propia es una **decisión registrada**, no un hueco.

## 9. Decisiones abiertas de la v1.9.0 (Astryx)

Cinco marcadores nuevos. Ninguno bloquea el merge; los tres primeros tocan el
sitio en vivo, que está fuera del alcance del cambio.

| # | Decisión | Opciones | Recomendación |
|---|----------|----------|---------------|
| 1 | **Qué fuente lleva el cuerpo en web.** El skill dice «Calibri o el sans del sistema», y Calibri no es una fuente web. Hoy el sitio importa Carlito de Google Fonts | Carlito alojada (**≈ 328 KB** de woff2 medidos el 2026-12-03, solo subconjunto *latin*) · pila del sistema (**0 KB**) | **Pila del sistema.** 328 KB de tipografía de cuerpo pesan justo donde el ancho de banda es escaso, que es donde están los territorios que FUCAI acompaña. Space Grotesk sí se carga: los titulares son la marca y son pocos glifos |
| 2 | **Interlineado de los títulos grandes del sitio.** El CSS usa `line-height: 1.0` en h1 y `1.05` en h2; el tramo del sistema para ≥ 32 px es 1.25 | Unificar el CSS al tramo · tokenizar un tramo *display* propio más apretado | **Tokenizar el tramo apretado**: 1.0 en un titular de 49 px es una decisión tipográfica deliberada, no un descuido |
| 3 | **La sombra naranja del botón.** El hover del primario aplica `box-shadow: 0 6px 16px rgba(233,69,19,.25)`: una sombra **de color**, que el sistema prohíbe, con el naranja escrito a mano. `[B4]` no la ve porque solo mira hex y `rgba()` se le escapa | Quitarla · tokenizarla como excepción | **Quitarla.** El `translateY(-2px)` y el cambio a `accent.hover` ya comunican el estado |
| 4 | **`font-size: 11.5px` en `bloque-cifras.html`**, por debajo del suelo de 12 px que fija la escala web | Subir a `font.size.web.h6` (13 px) · declarar una excepción | **Subir a 13 px.** Son las etiquetas de las cifras de impacto: texto que se lee, no decoración |
| 5 | **`border-radius: 6px` en el bloque 6 del CSS** (envoltorio de imágenes), fuera de la escala 0 / 4 / 8 | Alinear a `radius.container` (4 px) · añadir un primitivo de 6 px | **Alinear a 4 px.** Un tercer radio para un solo uso no se sostiene |

Las cinco son cambios visibles en el sitio y por eso **no se aplicaron**: el sitio
de Squarespace está fuera del alcance de este cambio y las decisiones de marca son
humanas.

---

## Resumen por prioridad

| Prioridad | Vacíos |
|-----------|--------|
| **Alta (decisión humana)** | Posicionamiento formal · arquetipo · personalidad. |
| **Media (decisión)** | "familias acompañadas" · política de localización · audiencias detalladas · las cinco decisiones de §9. |
| **Media (deuda técnica)** | Logo (mono/SVG/tamaño mín.) · librería de iconos · builders docx · **QA pptx/xlsx** · dependencia `naane-branding` · pruebas de los generadores. |
| **Baja** | Convención de commit/tag del último cambio · puntuación · glosario · microcopy · ilustración · banco de fotos · LICENSE · LFS en remoto. |

Resueltos en v1.9.0 y retirados de la tabla: H4–H6 y escala web · grilla y
breakpoints · data-viz en oscuro · **colores de estado** · CI. Los tokens sin consumidor dejan de ser un
vacío: ahora son una **regla** de la taxonomía.

**Nada de lo anterior es un error del sistema:** son extensiones previstas (decisiones
de marca de FUCAI) o deuda técnica acotada. La fuente de verdad (tokens), el motor y la
verificación `[GEN]` están sanos y en sincronía.
