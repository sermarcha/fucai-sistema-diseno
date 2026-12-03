# Changelog

Todas las modificaciones notables de este repositorio se documentan aquí.
El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y el versionado es [Semántico](https://semver.org/lang/es/) (MAJOR.MINOR.PATCH):

- **MAJOR** — cambios que rompen la compatibilidad de los tokens o la taxonomía.
- **MINOR** — nuevos tokens, temas, componentes o capas, compatibles hacia atrás.
- **PATCH** — correcciones de valores, documentación o andamiaje.

## [No publicado]

_Nada aún._

## [1.9.0] — 2026-12-03

MINOR: fundaciones de token para pantalla, inspiradas en **Astryx 0.7.17** (Meta,
MIT) — ideas, no dependencia. Entrega A del plan de mejoras. Cierra cuatro vacíos
de `07_gobernanza/analisis-de-vacios.md` y corrige un defecto de accesibilidad del
sitio. **Ningún token existente cambia de nombre ni de valor**, y las tres
plantillas de Office salen byte a byte idénticas.

### Añadido

- **Escala tipográfica de pantalla, generada por fórmula** (`font.scale`). Cierra
  «faltan H4–H6 y la escala web» (§3). `tokens.json` guarda solo base (16 px),
  razón (1,25) y el mapa rol → paso; los tamaños los derivan `lib/tokens.js` y su
  espejo `lib/tokens.py` y se publican como `font.size.web.*`: display 49 · H1 39 ·
  H2 31 · H3 25 · H4 20 · H5 16 · H6 13 · cuerpo 16 · caption y footer 13 px. La
  **regla de redondeo** queda por escrito —entero más cercano, la mitad hacia
  arriba— porque `round()` de Python redondea al par y `Math.round()` de JS no.
  Razón 1,25 porque es la media geométrica de la escala impresa (1,263 de 11 a
  28 pt). **Ningún rol baja de 12 px.** Interlineado por tramos
  (`font.lineHeight.web.*`): 1.5 bajo 20 px · 1.4 de 20 a 31 · 1.25 desde 32.
- **Escala de espaciado de pantalla** (`space.web.*`): los mismos siete pasos en
  px sobre base 4. Importa porque 1 pt = 1,333 px y hasta ahora el único
  espaciado tokenizado estaba en pt: usarlo en una hoja de estilos dejaba el
  espaciado un 33 % corto.
- **`layout.breakpoint.compact`** (640 px), el único corte que FUCAI decide — el
  que ya usaba `bloque-cifras.html`. Squarespace 7.1 y AppSheet **no exponen
  breakpoints**; eso queda documentado como dato con su fuente, no como token.
- **Radios nombrados por su uso**: `radius.element` y `radius.container`, alias de
  `radius.sm` (4 px). No cambian ningún valor visible; zanjan la ambigüedad de
  `card.md`, que ofrecía «4 u 8 px» sin criterio.
- **Tokens de anillo de foco** (`focus.ring.color/width/offset/style`), con el
  color de cada tema en `temas/*.json`.
- **Colores de estado** (`state.success`, `.pending`, `.attention`, `.critical`),
  con su equivalente invertido en el tema oscuro. Cierra el último vacío que
  bloqueaba la Entrega B. La paleta **no gana ningún color**: los cuatro
  referencian primitivos existentes, así que el rojo y el azul genéricos siguen
  fuera.
  **El éxito no es verde**, y es la decisión que importa. El verde es exclusivo
  de territorio por regla del Manual v1.1, y en las apps de FUCAI ambas cosas
  conviven —un módulo de chagras tiene registros territoriales *y* registros
  aprobados—, así que teñir de verde un «aprobado» volvería ambiguo el color. El
  éxito se afirma en negro con un check. El principio: **FUCAI no celebra con
  color; colorea lo que pide atención**. Y no cuesta nada, porque el estado ya
  debía comunicarse con forma y palabra por accesibilidad.
- **Ventana de serie de las rampas, por tema** (`02_identidad-visual/color.md`).
  Cierra «data-viz en oscuro» (§3) con un hallazgo: **las rampas no necesitan
  valores distintos en oscuro**; lo que cambia es cuántos pasos pueden llevar una
  serie. En claro, 3 pasos por rampa; en oscuro, hasta 6.
- **`scripts/check-compat.js`** + instantáneas en `03_tokens/compat/`: prueba
  mecánica de que ningún token se renombra, se borra ni cambia de valor.
- **`scripts/check-parity.py`**: compara clave por clave lo que resuelve el
  cargador de Node contra el de Python. Sin esto, una diferencia de redondeo
  entre lenguajes produciría tamaños distintos según quién genere la pieza.
- **Seis verificaciones nuevas en `build-skill.js`**, todas en CI: **[B6]**
  escala derivada (ningún rol < 12 px, cuerpo = base, hay paso display) y scope
  por plataforma (px/rem bajo `.web`, pt fuera; lista cerrada de grupos de primer
  nivel) · **[B7]** cadena de la taxonomía (ningún hex fuera de `color.*`; cada
  nivel referencia al que le toca) · **[B8]** ventana de serie recalculada desde
  tokens y temas · **[B9]** los generadores de impresión no consumen grupos de
  pantalla · **[B10]** matriz de contraste del anillo de foco (28 pares) · **[B11]** colores de
  estado: ningún estado es verde en ningún tema, cada uno alcanza 3:1 contra el
  lienzo de su tema, y todos declaran forma y palabra —la versión verificable de
  «el estado nunca se comunica solo con color»—.
- **Bloque de modo oscuro en el specimen**, renderizado desde `temas/oscuro.json`:
  el primer consumidor programático que tienen los archivos de tema.
- **`BLOQUE 0` en `fucai-custom.css`**: `:root` de custom properties generado
  desde los tokens, que el build reescribe y el CI compara byte a byte.

### Cambiado

- **El anillo de foco del sitio pasa de naranja a NEGRO** (y a blanco sobre
  lienzo oscuro). Es el único cambio visible de esta versión y corrige un defecto
  real: el anillo naranja pasa sobre blanco (3,94) y arena (3,21) pero queda en
  **1,00 sobre una sección naranja**, 1,62 sobre una verde y 1,95 en una caja
  durazno — justo donde más se navega con teclado. El negro es el único color de
  la paleta que alcanza ≥ 3:1 contra las ocho superficies claras y rellenos de
  marca.
- **[B4]** se amplía de «hex de la paleta» a «hex y medidas desde tokens», con
  regiones marcadas `[TOKENS]` donde no se admite ningún literal. Crecen a medida
  que cada bloque del CSS se migra, sin reescribir de golpe un archivo en
  producción.
- **[B2]** se extiende a `DESIGN.md` y a `skill/.../color-system.md`, que
  publicaban tablas de contraste que nadie verificaba pese a viajar dentro del
  paquete que se sube a claude.ai. Sus cifras estaban bien; ahora no pueden
  derivar. De 25 a 49 pares.
- **`[GEN]` ahora verifica los tokens numéricos.** `display()` devolvía `null`
  para los números, así que `font.weight.*`, `font.lineHeight.*` y
  `font.tracking.*` podían derivar en silencio. De 80 a 115 celdas verificadas.
- **Skill `fucai-branding` a 3.3**: escala de pantalla, espaciado en px, radios
  por uso, anillo de foco y ventana de serie en `SKILL.md`, `references/web.md`,
  `typography-layout.md`, `color-system.md` y `appsheet.md`.
- **`analisis-de-vacios.md`**: la entrada «Sin CI» de §7 llevaba meses en rojo sin
  serlo. Los **colores de estado** quedan resueltos y retirados de la tabla de
  prioridades. Las sombras internas de estado siguen fuera, pero ya no por falta
  de tokens: por falta de consumidor.
- CI: paridad de cargadores, verificación de que nada generado quedó sin
  commitear, specimen de humo y QA de la plantilla `.docx`.

### Deprecado

_Nada._ Ningún token se renombró ni se eliminó; `radius.sm` y `radius.md` siguen
siendo los primitivos, y los nombres por uso son alias que apuntan a ellos.

### Decisiones abiertas

Ya **no** queda ninguna que bloquee trabajo. Cinco `[POR CONFIRMAR]` nuevos en `07_gobernanza/analisis-de-vacios.md` §9, todos
sobre el sitio en vivo (fuera del alcance de este cambio): fuente del cuerpo en
web, interlineado de los títulos grandes, la sombra naranja del botón, el
`font-size: 11.5px` de `bloque-cifras.html` y su `border-radius: 6px`.

## [1.8.0] — 2026-08-26

MINOR: nuevo token `accent.hover`, nuevas verificaciones del build, guía rápida,
specimen y fichas nuevas. Aplica el plan de la revisión de agosto
(`07_gobernanza/revision-sistema-2026-08.md`, adenda al final).

### Añadido
- **Token `accent.hover`** (→ `color.naranja-oscuro`): hover/activo único de
  acciones sobre fondo claro (5.4:1 con blanco). Añadida la clave `accent.hover`
  a los 4 temas (oscuro usa durazno, 10.4:1 sobre negro). Resuelve la
  contradicción durazno vs. naranja-oscuro (H3).
- **`build-skill.js` — tres verificaciones nuevas que corren en CI**:
  **[B2]** contraste WCAG **calculado** desde los tokens vs. las tablas marcadas
  `[GEN] contraste calculado` (25 pares) · **[B3]** temas vs. tokens (claves
  idénticas, todo valor ∈ primitivos, `claro` = base, tienda/naane = claro por
  decisión 2026-06) · **[B4]** hex del CSS/HTML de Squarespace ∈ paleta (H6, H7).
  Empaquetado robusto en Windows/monturas (chmod antes de borrar/sobrescribir).
- **`GUIA-RAPIDA.md`**: la marca en una página para humanos (8 reglas duras,
  paleta, contraste esencial, voz, redes exprés, checklist). Sus tablas se
  verifican en el build como cualquier tabla `[GEN]`.
- **`scripts/generators/fucai_specimen.js`** (+ `npm run specimen`): genera
  `dist/specimen.html`, muestrario visual autocontenido desde los tokens
  (paleta con contraste calculado, rampas, tipografía, botones con hover
  correcto, tabla, banda arena, espaciado). QA visual de cada cambio de token.
- **`04_componentes/documento/one-pager-impacto.md`** (Borrador): pieza de una
  página para financiadores (dato héroe, historia VJACel, tabla de resultados,
  uso de recursos, aliados). Primer componente propio del Grupo 2 de audiencias.
- **`05_contenido-lenguaje/historia-de-impacto.md`** (Borrador): formato
  editorial VJACel reutilizable en carrusel, boletín, informes y web.
- **`07_gobernanza/revision-sistema-2026-08.md`**: revisión integral de agosto con
  verificación programática. Hallazgos nuevos: deriva del skill/DESIGN.md frente a
  las reglas de julio (H1), cifras de contraste documentadas que no coinciden con el
  cálculo WCAG (H2), hover contradictorio durazno vs. naranja-oscuro con falla de
  accesibilidad (H3), slogan naranja sobre arena a 3.21:1 (H4), temas y CSS
  Squarespace sin verificación en CI (H6, H7). Plan priorizado de 12 acciones para
  comunicación, coherencia e impacto.
- **`07_gobernanza/revision-redes-2026-07.md`**: revisión de los cinco últimos
  carruseles de redes frente al sistema; define el punto medio (proporción
  60-25-10-5 a nivel de carrusel, máx. 2 láminas intensas, prohibición de imágenes
  IA para representar personas/comunidades, texturas culturales con condiciones).
- **`04_componentes/social/carrusel.md`** reescrito a Borrador avanzado: principio
  rector, anatomía de 5–9 láminas (gancho → desarrollo → dato héroe → cierre),
  reglas duras, recursos autorizados con condiciones, 1080×1350 como default y
  lista de chequeo de 10 puntos.
- **`04_componentes/web/squarespace/`**: se crean los archivos de implementación que
  la guía referenciaba pero no existían — `fucai-custom.css` (11 bloques comentados:
  fuentes, header numerado, botones, enlaces, hero, imágenes, aliados, blog,
  newsletter, footer, accesibilidad) y `bloque-cifras.html` (contadores con
  IntersectionObserver y `prefers-reduced-motion`).
- **`04_componentes/web/GUIA-SQUARESPACE.md`** reescrita como guía paso a paso:
  §0 requisitos y glosario ES/EN de la interfaz, rutas exactas del panel 7.1, valores
  exactos por campo, punto de verificación («✓ Verifica») por sección y nueva tabla
  §12 de errores comunes y soluciones.
- **`04_componentes/cartografia/`** (Borrador): componente que fija las reglas de marca
  para mapas y **delega la implementación** cartográfica (estilos, gradientes por métrica,
  plantillas de impresión, KML) al repo **`fucai-geo`** (`qgis/sistema-diseno-mapas.md`).
  Lista las extensiones `carto.*` (agua, chagra, curva de nivel) candidatas a token de
  marca. Registrado en `07_gobernanza/mapa-fuente-de-verdad.md`.
- **Contenido estratégico oficial** en `01_fundamentos/plataforma-de-marca.md`:
  Personalidad de marca, Posicionamiento (Concepto Estratégico), Arquetipo (blend
  Puente/Sabio-Cuidador-Explorador), Narrativa de marca, "Qué nos hace único",
  "Nuestra lucha" y Pitch. Resuelve los `[Pendiente]` estratégicos de alta prioridad.
- **`01_fundamentos/audiencias.md`** reescrito con los **3 grupos oficiales**
  (comunidades+ciudadanía, socios estratégicos, marketing ético) con propuesta de
  valor, beneficios y mensaje clave.
- **`skill/naane-branding/`**: copiado al repo (antes solo se referenciaba; cierra la
  dependencia ausente del co-branding CC217).
- **`.github/workflows/ci.yml`**: CI que valida tokens.json, verifica las tablas
  `[GEN]` (`build-skill`) y empaqueta el skill en cada push/PR.
- `DESIGN.md`: añadidos concepto estratégico y personalidad en el contexto de marca.
- `03_tokens/taxonomia.md`: documentados los tokens reservados (sin consumidor aún).
- `07_gobernanza/analisis-de-vacios.md`: auditoría exhaustiva de vacíos.

### Cambiado
- **Contrastes recalculados con la fórmula WCAG** (H2) en
  `02_identidad-visual/color.md`, `06_accesibilidad/estandar-accesibilidad.md`,
  `DESIGN.md`, `GUIA-RAPIDA.md` y `skill/references/color-system.md`:
  naranja↔blanco 3.1→**3.9:1**, verde↔blanco 5.9→**6.4:1**, arena↔negro
  10.5→**17.1:1**, arena claro↔gris 8.5→**11.4:1**; filas nuevas para
  naranja↔arena (3.2:1, solo títulos grandes), hover (5.4:1) y tintes (✕ texto).
  Las reglas duras no cambian; ahora las cifras resisten auditoría.
- **Slogan de la banda arena** (H4): de naranja (3.2:1 en texto pequeño) a
  **gris texto** (10.3:1) en la ficha, en `scripts/generators/fucai_docx.js →
  coverFooterBand()` y en el script espejo del skill. Verificado con un .docx
  de humo (`check_fucai.py` PASS, footer en `#333333`).
- **Condiciones de uso de los tintes** (H5): durazno y verde claro quedan
  documentados como **solo fondo** con texto oscuro (tokens `$description`,
  `color.md`, fichas de botón/card, DESIGN.md y skill).
- **`DESIGN.md` sincronizado con las reglas de julio** (H1): carrusel 1080×1350
  con arco y máx. 2 láminas intensas, **prohibición de imágenes IA para
  personas/comunidades**, secciones nuevas de email y cartografía, contrastes y
  hover corregidos.
- **Skill `fucai-branding` → v3.2** (H1): reglas duras 9–11 nuevas (IA prohibida
  para personas; carrusel; tintes solo fondo + hover naranja oscuro),
  `references/canva.md` con la sección completa del carrusel,
  `references/photography.md` con la regla de IA y duotonos,
  `references/color-system.md` y `web.md`/`docx.md` con contrastes calculados,
  ruta de salidas generalizada y ejemplo de nombre de archivo unificado.
  **Pendiente manual: re-subir el paquete (`npm run package:skill`) a claude.ai.**
- **`README.md`** (H8): estado actualizado a v1.8.0 (decía "v0.1.0 — scaffolding")
  y sección de build reescrita (el build y el CI ya existen; comandos reales).
- `CONTRIBUTING.md` y `07_gobernanza/mapa-fuente-de-verdad.md`: documentadas las
  verificaciones B2/B3/B4 del build.
- `04_componentes/catalogo.md`: registrados one-pager de impacto, cartografía,
  historia de impacto y specimen.

### Por hacer
- Builders `actaHeader()`, `signatureTable()`, `chapterDivider()` en `fucai_docx.js`;
  verificador de QA para `.pptx` y `.xlsx`.
- Logo: versión monocromática, tamaño mínimo y formato SVG; poblar `iconos/` con `.svg`.
- Definir colores de estado (éxito/error/alerta), H4–H6 + escala web (rem), grilla y
  breakpoints responsive.
- Confirmar el término "familias acompañadas" y alinear los textos oficiales
  (narrativa/audiencias) al léxico ético; política de localización; `LICENSE`.
- Automatizar la publicación del `.skill` por Releases; añadir la URL del repositorio
  (canal de issues/PR) en gobernanza.
- Del plan de agosto (revision-sistema-2026-08): **re-subir el paquete del skill a
  claude.ai** (acción manual) · plantillas Canva del carrusel · instrumentos de
  impacto (banco de fotos, inventario de canales, herramienta de mailing) ·
  política retroactiva sobre piezas con imágenes IA · semántica de estado
  unificada (UI/mapas/dataviz) · builder `impactOnePager()` e indicadores estándar.

## [1.7.0] — 2026-06-24

### Añadido
- **`build-skill.js --package`**: ensambla un **skill subible a claude.ai** en
  `dist/skill-package/fucai-branding/` = el skill existente + las actualizaciones del
  sistema de diseño. Incluye: `SKILL.md` con frontmatter **compatible** (name ≤64,
  description ≤200), `design-system/` (brand-constants.json, tokens.css, tokens.flat.json,
  brand-platform.md con Misión/Visión/Valores), `assets/fonts/` (Space Grotesk
  Regular/Medium/Bold) y `DESIGN.md`. Script npm `package:skill`.

### Verificado
- Estructura con la carpeta `fucai-branding/` como raíz; descripción de 184 caracteres
  (≤200); fuentes, plantillas y recursos presentes.

## [1.6.0] — 2026-06-24

### Cambiado
- **`/DESIGN.md` ampliado** a 12 secciones con mayor nivel de detalle: índice;
  misión/visión/valores en el contexto; **voz** con VJACel, registros por contexto
  (email/informe/redes/web) y **microcopy** (CTA, enlaces, formularios, mensajes de
  estado); **color** con combinaciones autorizadas y rampas de data-viz; tipografía
  con escala de presentación; **logo** con cobranding; **componentes** de documento,
  presentación, redes (estructuras A/B/C + tamaños) y AppSheet; accesibilidad con
  foco/teclado/ARIA/movimiento; nuevas secciones de **fotografía e ilustración**,
  **iconografía**, **temas (claro/oscuro) y submarcas** (con paleta de modo oscuro en
  variables CSS) y **"cómo decidir en marca"** (arbitraje + reglas rápidas).

### Verificado
- Los 21 HEX citados coinciden con los primitivos de `tokens.json` (ninguno inventado).
- 9 marcadores `[POR CONFIRMAR]`.

## [1.5.0] — 2026-06-24

### Añadido
- **`/DESIGN.md`** en la raíz: fuente de verdad de identidad visual y voz para
  **Claude Design** (claude.ai/design). Ocho secciones (contexto y personalidad,
  voz y tono, color, tipografía, logo, espaciado/layout, componentes, accesibilidad),
  con tokens en **variables CSS** y el *porqué* de cada decisión. Valores extraídos
  reales de `03_tokens/tokens.json` y del skill; lo ausente queda como `[POR CONFIRMAR]`.

### Verificado
- Los 21 HEX citados en DESIGN.md coinciden con los primitivos de `tokens.json`
  (ninguno inventado). 8 marcadores `[POR CONFIRMAR]`.

## [1.4.0] — 2026-06-24

Completa el compilador `build-skill.js` (vía elegida para cerrar de forma duradera la
brecha skill ↔ sistema de diseño detectada en v1.3.1).

### Añadido / Cambiado
- **`scripts/build-skill.js` IMPLEMENTADO** (antes esqueleto):
  - **[B] Verifica** que las tablas `[GEN]` de las capas 02/06 coincidan con los
    tokens (16 tablas, 58 celdas); falla si hay deriva. Es el guardián de sincronía.
  - **[A] `--write` emite `dist/skill/`**: `tokens.flat.json` (tokens resueltos),
    `tokens.css` (variables web/AppSheet: colores, rampas, radius, elevation, motion,
    tipografía, espaciado), `brand-constants.json` (constantes que embeben los
    generadores) y `brand-platform.md` (Misión/Visión/Valores/Pilares). Este paquete
    es **"el skill que incluye todo el sistema de diseño"**.
- `lib/tokens.js` expone `flat` (mapa resuelto), `leaves`, `resolve` y `meta`.
- `package.json`: `build` ahora ejecuta `build-skill.js --write`; **versión 1.4.0**.
- `03_tokens/tokens.json` `$meta.version` = **1.4.0** (estaba desincronizado en 0.1.0).
- `mapa-fuente-de-verdad.md`, `versionado.md` y `scripts/README.md`: `build-skill`
  documentado como compilador (ya no "esqueleto").

### Verificado
- `build-skill --write` produce `dist/skill/` (5 archivos); verificación `[GEN]` en
  verde; los generadores corren y `check_fucai.py` da PASS; `dist/` ignorado por git.

## [1.3.1] — 2026-06-24

### Añadido
- `07_gobernanza/verificacion-skill.md` — verificación de cobertura del skill frente
  al sistema de diseño. Veredicto: el skill es la autoridad de origen (colores,
  tipografía, voz, componentes) y el sistema de diseño es un **superconjunto**; el
  skill **no** incluye el sistema de tokens, la Misión/Visión/Valores oficiales, los
  tokens de radius/elevation/motion, las fuentes ni la gobernanza. Cierre previsto vía
  `scripts/build-skill.js`.

## [1.3.0] — 2026-06-24

Tokeniza **forma y movimiento** (web/AppSheet), resolviendo los `[Pendiente]` de
`forma-y-profundidad.md`, `movimiento.md`, `web/boton.md` y `web/card.md`.

### Añadido
- Grupos en `03_tokens/tokens.json`:
  - `radius.*` — `none` (0), `sm` (4 px, **radio de marca** del Manual §6.4),
    `md` (8 px, contenedores).
  - `elevation.sm` — única sombra sutil (gris `color.gris-linea`, sin color);
    el default es **sin sombra**.
  - `motion.duration.*` — `fast` (150 ms), `base` (250 ms); `motion.easing.*` —
    `standard`/`in`/`out` (cubic-bezier).
- Tablas `[GEN]` de radius, elevation, duration y easing en
  `forma-y-profundidad.md` y `movimiento.md`; `build-skill.js` las detecta.

### Cambiado
- `web/boton.md` y `web/card.md` referencian `radius.*`, `elevation.sm` y `motion.*`
  (antes `[Pendiente]`).
- `espaciado-y-layout.md`: el radio deja de figurar como pendiente (ya tokenizado).

### Nota
- `radius.sm` (4 px) proviene del Manual §6.4; elevación y movimiento son defaults
  minimalistas del sistema (el Manual no los define), coherentes con la filosofía
  plana de FUCAI.

### Verificado
- Todas las referencias resuelven; los 4 temas conservan claves idénticas; las
  tablas `[GEN]` coinciden con los tokens; los generadores corren y `check_fucai.py`
  da PASS.

## [1.2.0] — 2026-06-24

Completa la cobertura de color del Manual: tokeniza las rampas de visualización de
datos —incluida la **rampa verde** de territorio— que antes solo vivían en el skill.

### Añadido
- **9 primitivos de color faltantes** en `03_tokens/tokens.json` (pasos de rampa
  naranja: `naranja-medio`, `durazno-claro`, `naranja-niebla`; pasos de rampa verde:
  `verde-oscuro`, `verde-medio`, `verde-palido`, `verde-niebla`; grises `gris-medio`
  #999999 y `gris-relleno` #E8E8E8). La paleta del Manual v1.1 queda **completa**.
- Grupo **`dataviz.ramp.*`**: rampas naranja (serie general), verde (**solo
  territorio/naturaleza**) y neutral (ejes/etiquetas), 7 pasos cada una, que
  referencian primitivos (ningún hex repetido a mano).
- `lib/tokens.js` y `lib/tokens.py` exponen `RAMP_ORANGE`/`RAMP_GREEN`/`RAMP_NEUTRAL`;
  `scripts/build-skill.js` las incluye en las constantes de marca.
- `02_identidad-visual/color.md`: tabla `[GEN]` de las tres rampas; grises
  `gris-medio` y `gris-relleno` añadidos.

### Cambiado
- `scripts/generators/fucai_xlsx.py`: las rampas se **leen de tokens.json** (antes
  literales) — resuelto el `[Pendiente]` de tokenización de data-viz.
- `03_tokens/taxonomia.md`: documenta el grupo `dataviz`.

### Verificado
- 0 colores del skill faltan en tokens; todas las referencias resuelven; los 4 temas
  conservan claves idénticas (19); la tabla `[GEN]` de rampas coincide con los tokens;
  los generadores corren y `check_fucai.py` da PASS.

## [1.1.0] — 2026-06-24

Incorpora las respuestas del dueño de marca a los puntos de revisión humana del
informe v1.0.0 (`07_gobernanza/informe-revision.md`, adenda).

### Añadido
- **Misión, Visión y 12 Valores oficiales** de FUCAI en
  `01_fundamentos/plataforma-de-marca.md`.
- **Asignación de roles** en `07_gobernanza/modelo-de-gobernanza.md`:
  Dueño de marca = Fundación Caminos de Identidad (FUCAI, institucional);
  Mantenedor = Sergio Martínez.
- Adenda de respuestas de revisión humana en `07_gobernanza/informe-revision.md`.

### Cambiado
- **Submarca Tienda** (`03_tokens/temas/tienda-fucai.json`): por decisión del dueño de
  marca usa la **paleta FUCAI**; se descartan los provisionales terracota/ocre
  (`03_tokens/taxonomia.md` actualizado). Los 4 temas siguen con claves idénticas.
- **Referencias a archivos normalizadas** a rutas repo-relativas en fichas de
  componente, identidad visual y gobernanza.

### Pendiente (permanece, requiere decisión humana)
- Posicionamiento formal y arquetipo de marca; enunciado de personalidad (opcional).
- Canal de issues/PR (URL del remoto en GitHub).
- Hoja de ruta técnica aprobada: `build-skill.js` pleno y tokens diferidos.

## [1.0.0] — 2026-06-24

Primera versión estable. Auditoría completa (Fase 5) del sistema construido en las
Fases 1–4. Informe íntegro en `07_gobernanza/informe-revision.md`.

### Revisado
- Lista de verificación de 12 puntos: integridad de tokens, coherencia de valores,
  reglas duras, léxico ético, referencias/rutas, Git LFS, estructura, skill,
  configuración, compatibilidad técnica, pendientes y versionado.
- Resultado: 0 hallazgos críticos; 2 medios y 3 menores; ~35 `[Pendiente]`, todos
  esperados; 0 omisiones. Generadores corren y `check_fucai.py` da PASS.

### Corregido
- `.gitattributes`: las reglas de LFS para `*.docx/*.xlsx/*.pptx` ahora cubren las
  plantillas del skill (antes quedaban fuera de LFS).
- Coherencia de la regla de secciones de Word: armonizado a **2–3
  (portada/cuerpo/contraportada)** en `encabezado-acta.md`, `divisor-capitulo.md` y
  este CHANGELOG (antes algunas fichas decían "2"), alineado con el generador real.
- `color.md`: marcador `[GEN]` aclarado (HEX desde tokens; RGB/CMYK/Pantone desde
  Manual) y detector de `build-skill.js` hecho robusto a marcadores con sufijos.

### Añadido
- `07_gobernanza/informe-revision.md` — informe de revisión por severidad, con
  correcciones aplicadas y puntos para revisión humana.

## [0.4.0] — 2026-06-24

### Añadido
- **Componentes (`04_componentes/`)**: `catalogo.md` + fichas de `documento/`
  (portada, banda-arena, pie-naranja, encabezado-acta, tabla-firmas,
  divisor-capitulo), `presentacion/` (portada-titulo, slide-contenido),
  `appsheet/patrones.md`, `social/` (post, story, carrusel) y `web/` (boton, card).
  Las fichas de documento codifican las reglas técnicas críticas (fondo blanco,
  bug `rId0`, 2–3 secciones (portada/cuerpo/contraportada), bandas en `Footer`, `lineRule:"atLeast"`, campos abiertos).
- **Motor (`scripts/`)**: `lib/tokens.js` y `lib/tokens.py` (cargan y resuelven
  `tokens.json`); generadores **reutilizados del skill y adaptados** para leer la
  marca desde tokens (`fucai_docx.js`, `fucai_pptx.js`, `fucai_xlsx.py`,
  `check_fucai.py`); `build-skill.js` (esqueleto documentado del compilador);
  `scripts/README.md`.
- **Gobernanza (`07_gobernanza/`)**: `modelo-de-gobernanza.md`, `versionado.md`,
  `onboarding.md`, `mapa-fuente-de-verdad.md`.

### Cambiado
- `package.json`: CommonJS (se quitó `type: module`) para los generadores
  reutilizados; nuevos scripts `build:skill` y `qa:docx`.
- Eliminados los `.gitkeep` de `04_componentes/*`, `07_gobernanza/` y `scripts/*`.

### Verificado
- Los cuatro generadores corren tras la adaptación; `check_fucai.py` da PASS en
  todas las reglas duras sobre un `.docx` de prueba (fondo blanco, sin `rId0`,
  3 secciones, paleta y tipografías correctas). Ningún color/familia quedó quemado.

## [0.3.0] — 2026-06-24

### Añadido
- **Identidad visual (`02_identidad-visual/`)**: `logo/manual-de-logo.md`,
  `color.md`, `tipografia.md`, `espaciado-y-layout.md`, `iconografia.md`,
  `fotografia.md`, `ilustracion.md`, `forma-y-profundidad.md`, `movimiento.md`.
  Las tablas de valores se marcan `<!-- [GEN] derivado de tokens.json -->` y se
  rellenan con los tokens vigentes (no se quemaron HEX/tamaños a mano fuera de ellas).
- **Fuentes Space Grotesk** en `02_identidad-visual/tipografia/` (Git LFS):
  `SpaceGrotesk-{Regular,Medium,Bold}.ttf` (escritorio) + `.woff2` latin y
  latin-ext (web), con `FUENTES.md` de procedencia y licencia OFL.
- **Accesibilidad (`06_accesibilidad/`)**: `estandar-accesibilidad.md`
  (WCAG 2.2 AA, contraste cruzado con tokens) y `lenguaje-inclusivo.md`
  (eje ético: comunidades protagonistas).
- `*.ttf` añadido a las reglas de Git LFS en `.gitattributes`.

### Nota
- Los `.otf` originales de Space Grotesk no se descargaron: el entorno bloquea
  `raw.githubusercontent.com`. Se entregan `.ttf`/`.woff2` auténticos desde la
  distribución de Google Fonts; el `.otf` queda como `[Pendiente]` con instrucciones.

## [0.2.0] — 2026-06-24

### Añadido
- **Capa estratégica (`01_fundamentos/`)**: `plataforma-de-marca.md`,
  `principios-de-diseno.md`, `voz-y-tono.md`, `audiencias.md`.
- **Capa de contenido y lenguaje (`05_contenido-lenguaje/`)**: `guia-editorial.md`,
  `microcopy.md`, `lexico-institucional.md`, `localizacion.md`.
- Cada archivo es una plantilla estructurada con datos reales de FUCAI donde
  existen y marcadores `> [Pendiente: …]` donde el skill no aporta contenido
  oficial (no se inventó misión, visión, valores ni arquetipo).

### Cambiado
- Eliminados los `.gitkeep` de `01_fundamentos/` y `05_contenido-lenguaje/` al
  quedar pobladas.

## [0.1.0] — 2026-06-24

### Añadido
- **Scaffolding inicial** del sistema de diseño FUCAI.
- Repositorio git inicializado con rama `main`.
- Archivos de raíz: `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`,
  `.gitattributes` (Git LFS), `.gitignore`, `package.json`, `requirements.txt`.
- Árbol completo de las 7 capas con `.gitkeep` en las carpetas vacías.
- **Fuente de verdad poblada:** `03_tokens/tokens.json` en formato W3C Design
  Tokens con tres niveles (primitivos, semánticos por superficie, de componente),
  más tokens tipográficos y de espaciado.
- `03_tokens/taxonomia.md` con la nomenclatura, los alias y la regla de scope
  por plataforma.
- Cuatro temas con claves idénticas: `claro.json`, `oscuro.json`,
  `tienda-fucai.json` y `cobranding-naane.json`.
- Copia viva del skill institucional en `skill/fucai-branding/`.
- Logos `logo_naranja.png` y `logo_blanco.png` en `02_identidad-visual/logo/`.
