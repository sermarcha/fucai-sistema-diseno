# FUCAI — Páginas del sitio web (y artefactos HTML/React)

El sitio (www.fucaicolombia.org, en **Squarespace**) es "la casa de FUCAI": ahí conviven donantes, aliados, gobierno, comunidades y ciudadanía. Lenguaje accesible para todos. Para la redacción, sigue también `references/voice-tone.md`.

## Principios de diseño en web
- **Fondo blanco por defecto**; el color entra por acentos, secciones y datos, nunca como muro. Proporción 60-25-10-5.
- **Un elemento focal por sección** (un hero, un dato, un llamado). Mucho aire entre bloques.
- **Verde `#2D6A4F` solo** en páginas/secciones de territorio, naturaleza e impacto ambiental (Soberanía Alimentaria, Impacto). No intercambiable con el naranja.

## Tipografía web
- Títulos: **Space Grotesk** Bold (Google Fonts CDN). Tracking levemente negativo en H1 grandes. En **AppSheet**, Roboto.
- La escala de pantalla **se deriva por fórmula**, no se escribe a mano: `tamaño_px = redondeo(16 × 1,25^paso)`, redondeando al entero más cercano con la mitad hacia arriba; el rem es el px entre 16.

| Rol | Paso | px | rem | Interlineado |
|-----|------|----|-----|--------------|
| Display (hero) | +5 | 49 | 3.0625 | 1.25 |
| H1 | +4 | 39 | 2.4375 | 1.25 |
| H2 | +3 | 31 | 1.9375 | 1.4 |
| H3 | +2 | 25 | 1.5625 | 1.4 |
| H4 | +1 | 20 | 1.25 | 1.4 |
| H5 | 0 | 16 | 1 | 1.5 |
| H6 (etiqueta, mayúscula) | −1 | 13 | 0.8125 | 1.5 |
| Cuerpo | 0 | 16 | 1 | 1.5 |
| Caption / Footer | −1 | 13 | 0.8125 | 1.5 |

- **Suelo del sistema: 12 px.** Ningún rol baja de ahí.
- Interlineado por tramos: menos de 20 px → 1.5 · de 20 a 31 px → 1.4 · 32 px o más → 1.25.
- **Cuerpo:** Calibri no es una fuente web (no se puede servir). Usa la pila del sistema, o Carlito alojada si la pieza debe coincidir métricamente con los documentos — cuesta ≈ 328 KB de woff2. Decisión de marca pendiente; ver `07_gobernanza/analisis-de-vacios.md` §9.

## Elementos de identidad (Manual §6.4)
- **Favicon:** la "F" en naranja `#E94513` sobre blanco (32×32 px, PNG).
- **Hero (inicio):** el headline principal **es un pilar de marca** — usa *"Nuestro camino es la identidad"*. Máx. 8 palabras, sin signos de exclamación.
- **Botones primarios:** fondo naranja, texto blanco, bordes redondeados 4 px.
- **Botones secundarios:** borde naranja, fondo transparente, texto naranja.
- **Enlaces:** naranja, sin subrayado en estado normal, subrayado en hover.
- **Footer:** siempre *"Nuestro centro es la periferia"* (firma) + www.fucaicolombia.org.

## Redacción por bloque (guía editorial §2.1)
| Bloque | Directriz |
|--------|-----------|
| Título Hero | Pilar *Nuestro camino es la identidad*. Máx. 8 palabras, sin "!" |
| Subtítulos | Infinitivo o 1ª persona plural: "Articular saberes", "Acompañamos comunidades". Nunca 3ª persona institucional |
| Cuerpo | Párrafos ≤4 líneas; una idea por párrafo; un dato concreto cada 2 párrafos como mínimo |
| Llamados a la acción | Verbos directos: "Conoce nuestro trabajo", "Súmate", "Aliánzate". Evitar "Haz clic aquí" / "Más información" |
| Quiénes Somos | Arrancar con el propósito (articular saberes ancestrales y modernos para el bienestar y la sostenibilidad). Los 4 pilares como declaraciones, no como lista |
| SEO | Integrar naturalmente: identidad cultural, pueblos indígenas, Amazonía, soberanía alimentaria, comunidades indígenas Colombia |

## Mapa de pilares por página (plataforma de marca)
- *Nuestro camino es la identidad* → Hero de Inicio, Quiénes Somos.
- *Nuestro centro es la periferia* → página de Impacto, sección de metodología.
- *Trabajo local, impacto global* → página Aliánzate, datos globales.
- *Un discurso que se come, se bebe y se respira* → Blog, página de Soberanía Alimentaria.

## Imágenes
Fotografía real de comunidades y territorio como protagonista (ver `references/photography.md`); una imagen fuerte por sección, no collages. Texto sobre foto solo con degradado oscuro y contraste ≥4.5:1.

## Accesibilidad
Contraste mínimo 3:1 títulos, 4.5:1 cuerpo. Naranja↔blanco (3.9:1) solo en títulos grandes, nunca en cuerpo. Tintes al 50 % (naranja claro/verde claro) solo como fondo con texto oscuro, nunca texto/ícono; hover de acciones = naranja oscuro #C13A10. Nunca transmitir información solo por color (añade texto/ícono/forma).

**Anillo de foco: NEGRO, no naranja.** 2 px sólidos con 2 px de separación, con `outline` (nunca `box-shadow`, que el modo de alto contraste descarta). El negro es el único color de la paleta que alcanza ≥ 3:1 contra las ocho superficies claras y rellenos de marca; el naranja pasa sobre blanco (3.94) y arena (3.21) pero queda en **1.00 sobre una sección naranja**, 1.62 sobre una verde y 1.95 en una caja durazno: ahí el anillo no se ve. Sobre el lienzo oscuro, el anillo es blanco. Matriz completa en `06_accesibilidad/estandar-accesibilidad.md`.

## Tokens para HTML / React (artefactos y componentes)
El juego completo de variables, generado desde los tokens, está en
`design-system/tokens.css` (dentro de este mismo paquete). Resumen de lo que más
se usa:

```css
:root{
  --fucai-color-naranja:#E94513; --fucai-color-arena:#EDE8D3; --fucai-color-verde:#2D6A4F;
  --fucai-color-blanco:#FFFFFF; --fucai-color-negro:#000000;
  --fucai-color-durazno:#F4A28A; --fucai-color-arena-claro:#F6F3E9; --fucai-color-verde-claro:#74B597;
  --fucai-color-gris-texto:#333333; --fucai-color-gris-borde:#666666; --fucai-color-gris-linea:#CCCCCC;
  --fucai-font-heading:'Space Grotesk','Arial Black',sans-serif;
  --fucai-font-body:Calibri,Carlito,Arial,sans-serif;
  /* escala de pantalla, derivada de base 16 px y razón 1,25 */
  --fucai-font-size-display:49px; --fucai-font-size-h1:39px; --fucai-font-size-h2:31px;
  --fucai-font-size-h3:25px; --fucai-font-size-h4:20px; --fucai-font-size-h5:16px;
  --fucai-font-size-h6:13px; --fucai-font-size-body:16px;
  --fucai-line-height-body:1.5; --fucai-line-height-heading:1.4; --fucai-line-height-display:1.25;
  /* espaciado de PANTALLA en px — no confundir con la escala en pt de impresión */
  --fucai-space-web-xs:4px; --fucai-space-web-sm:8px; --fucai-space-web-md:12px;
  --fucai-space-web-lg:16px; --fucai-space-web-xl:24px; --fucai-space-web-2xl:32px;
  --fucai-space-web-3xl:48px;
  --fucai-radius-element:4px; --fucai-radius-container:4px;
  --fucai-focus-ring-color:#000000; --fucai-focus-ring-width:2px;
  --fucai-focus-ring-offset:2px; --fucai-focus-ring-style:solid;
  --fucai-breakpoint-compact:640px;
}
```

- **El espaciado de pantalla va en px, no en pt.** 1 pt = 1,333 px: escribir el valor en pt dentro de una hoja de estilos deja el espaciado un 33 % corto.
- Importar Space Grotesk de Google Fonts. Fondo blanco; un elemento focal por vista.
- Botones: primario → fondo naranja, texto blanco, radio `--fucai-radius-element` (4 px); secundario → borde naranja, fondo transparente, texto naranja. Enlaces → naranja, subrayado solo en hover.
- **Anillo de foco obligatorio** en todo lo accionable:
  `outline: var(--fucai-focus-ring-width) var(--fucai-focus-ring-style) var(--fucai-focus-ring-color); outline-offset: var(--fucai-focus-ring-offset);`
- Un solo breakpoint propio: por debajo de 640 px, todo a una columna.
- Footer del artefacto: firma en cursiva + URL.
