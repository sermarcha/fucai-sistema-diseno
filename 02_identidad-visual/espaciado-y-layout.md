# Espaciado y layout — FUCAI

> El espaciado es el **motor del minimalismo**. Valores: autoridad de
> `03_tokens/tokens.json` (`space.*`, `layout.*`). Tablas marcadas `[GEN]`.

## Escala de espaciado (base 8)

<!-- [GEN] derivado de tokens.json (space.*, en pt) -->

| Token | Valor | Talla |
|-------|-------|-------|
| `space.xs` | 4 pt | — |
| `space.sm` | 8 pt | **unidad base** |
| `space.md` | 12 pt | — |
| `space.lg` | 16 pt | — |
| `space.xl` | 24 pt | — |
| `space.2xl` | 32 pt | — |
| `space.3xl` | 48 pt | — |

Escala única **4 · 8 · 12 · 16 · 24 · 32 · 48**. En docx-js, `spacing` va en
veinteavos de punto (pt × 20). Se agrupa con espacio en blanco, no con cajas ni
bordes.

## Escala de espaciado de pantalla (base 4)

Los mismos siete pasos y los mismos nombres, **en px sobre base de 4**. El ritmo
de la marca es uno solo; lo que cambia es la unidad. De Astryx 0.7.17 (MIT) se
toma la base de 4 px, **no** sus quince pasos ni sus medios pasos: el sistema ya
tiene siete y añadir ocho más sin consumidor contradice el minimalismo.

<!-- [GEN] derivado de tokens.json (space.web.*, en px) -->

| Token | Valor | Uso |
|-------|-------|-----|
| `space.web.xs` | 4 px | Base de la escala de pantalla |
| `space.web.sm` | 8 px | Separación interna mínima |
| `space.web.md` | 12 px | Dentro de un mismo grupo |
| `space.web.lg` | 16 px | Separación estándar entre elementos |
| `space.web.xl` | 24 px | Entre bloques |
| `space.web.2xl` | 32 px | Aire entre grupos |
| `space.web.3xl` | 48 px | Aire entre secciones |

> **No son intercambiables con los de impresión.** 1 pt = 1,333 px: escribir
> `16px` donde el token dice `space.lg` (16 **pt**) deja el espaciado un 33 %
> corto. En una hoja de estilos se usa siempre `space.web.*`; en un documento de
> Word o una presentación, siempre `space.*`. Lo verifica `[B6]` en
> `scripts/build-skill.js`: lo que está bajo `.web` se mide en px o rem, y lo que
> no, en pt.

## Grilla y breakpoints (web/AppSheet)

Aquí hay que separar dos cosas que se confunden con facilidad: **lo que impone la
plataforma** y **lo que decide FUCAI**. Solo lo segundo se tokeniza. Tokenizar un
valor que no controlamos promete un control que no existe.

### Lo que imponen las plataformas (dato, no token)

| Plataforma | Qué hace con el responsive | Fuente |
|------------|----------------------------|--------|
| **Squarespace 7.1** | No tiene estilos móviles separados ni breakpoints configurables: el sitio es fluido y se adapta solo al ancho de la ventana. El control del diseño móvil se hace **por sección, en Fluid Engine** (reordenar, redimensionar y ocultar bloques para móvil), no con media queries. Squarespace no publica el ancho en el que cambia, y el CSS personalizado queda fuera de su soporte. | [Make style changes to your site](https://support.squarespace.com/hc/en-us/articles/205815788-Make-style-changes-to-your-site) · [Design mobile page layouts in Fluid Engine](https://support.squarespace.com/hc/en-us/articles/46306741295757-Design-mobile-page-layouts-in-Fluid-Engine) (consultadas 2026-12-03) |
| **AppSheet** | No expone breakpoints. El número de columnas lo decide el ancho de pantalla del dispositivo; quien construye la app solo elige **ancho de columna** `Default` / `Narrow` / `Wide`, y para vistas de detalle puede activar un diseño multicolumna de **máximo 3 columnas** en escritorio. | [Control column width in a view](https://support.google.com/appsheet/answer/10107316) · [Detail view type](https://support.google.com/appsheet/answer/10106385) (consultadas 2026-12-03) |

**Consecuencia práctica:** como el ancho al que Squarespace reorganiza su propia
maquetación es un detalle interno que puede cambiar sin aviso, **ningún bloque de
código propio debe depender de él**. Cada bloque se hace fluido por su cuenta.

### Lo que decide FUCAI (sí se tokeniza)

<!-- [GEN] derivado de tokens.json (layout.breakpoint.*) -->

| Token | Valor | Regla |
|-------|-------|-------|
| `layout.breakpoint.compact` | 640 px | Por debajo de este ancho, el contenido de un bloque propio pasa a **una columna** y los grupos horizontales se apilan |

Un solo corte, deliberadamente. Es el que ya usa
`04_componentes/web/squarespace/bloque-cifras.html`, y FUCAI no tiene hoy ninguna
pieza que necesite un segundo. Astryx define cinco (`sm 640 · md 768 · lg 1024 ·
xl 1280 · 2xl 1536`): quedan como referencia, no como sistema — copiarlos daría
cuatro tokens sin consumidor.

> La antigua nota «[Pendiente: tokenizar la grilla de columnas, anchos de
> contenedor y breakpoints responsive]» queda **resuelta en lo que era
> resoluble**. La grilla de columnas y los anchos de contenedor **no se tokenizan
> a propósito**: en las dos plataformas que FUCAI usa los fija la plataforma, y un
> token que nadie puede hacer cumplir es peor que ninguno. Ver
> `07_gobernanza/analisis-de-vacios.md`.

### Reglas de composición en pantalla

- **Un foco por sección.** Si dos elementos compiten, se separan en dos secciones.
- Se agrupa con **aire**, no con cajas ni bordes: el espaciado es el motor del
  minimalismo también en pantalla.
- El ancho de contenido lo fija Squarespace por sección; los bloques propios se
  ajustan al contenedor que reciben (`max-width: 100%`), nunca a un ancho fijo.
- **Botones:** radio `radius.element` (4 px, ver `forma-y-profundidad.md`).

## Márgenes de página (print)

<!-- [GEN] derivado de tokens.json (layout.margin) -->

| Token | Valor | Formato |
|-------|-------|---------|
| `layout.margin.a4` | 2.5 cm | A4 |
| `layout.margin.letter` | 1 in | Carta |

Márgenes consistentes en todo el documento. **Un elemento focal** por página o
diapositiva; si compite, se divide.

## Composición para documentos (Word/PDF)

- **Portada (blanca):** logo naranja (≈4 cm) arriba a la izquierda · filete naranja
  · gran espacio en blanco (~⅓ de página) · título · subtítulo · un pilar en
  cursiva · al pie, **banda arena** (`surface.warmth.docx`) con fecha/proyecto/slogan.
- **Cuerpo:** encabezado de solo texto + filete naranja; pie con filete naranja,
  firma y número de página. Fondo blanco siempre.
- **Contraportada (blanca):** logo naranja centrado · slogan en cursiva · contacto
  · **barra naranja delgada al pie** (≈8 mm) con la URL en blanco.
- 2–3 secciones por documento (portada/cuerpo/contraportada), nunca una por capítulo.

## Composición para presentaciones

Patrón "sándwich": portada (fondo color) → contenido (blanco, barra naranja arriba,
barra arena al pie, máx. 6 líneas) → dato/cita → divisoria de sección → cierre.
