# Tipografía — FUCAI

> Reglas de uso tipográfico. Familias, tamaños y pesos son autoridad de
> `03_tokens/tokens.json` (grupo `font`). Archivos de fuente y procedencia en
> `tipografia/FUENTES.md`. Tablas de valores marcadas `[GEN]`.

## Dos fuentes, una identidad

- **Titulares: Space Grotesk Bold.** Solo títulos y encabezados; nunca cuerpo,
  tablas, captions ni footers. Respaldo: Arial Black.
- **Cuerpo: Calibri.** Sustituto métrico idéntico **Carlito** (Canva o donde no
  haya Calibri). En **AppSheet**, sustituto **Roboto** para titulares.
- **Logo: Futura PT Demi** (solo en el archivo del logo, no se sustituye).

Máximo **dos fuentes por documento**.

## Familias (tokens)

<!-- [GEN] derivado de tokens.json (font.family) -->

| Token | Valor (familia + respaldos) |
|-------|------------------------------|
| `font.family.heading` | Space Grotesk, Arial Black, sans-serif |
| `font.family.body` | Calibri, Carlito, Arial, sans-serif |
| `font.family.logo` | Futura PT Demi |

## Pesos (tokens)

<!-- [GEN] derivado de tokens.json (font.weight) -->

| Token | Valor |
|-------|-------|
| `font.weight.regular` | 400 |
| `font.weight.bold` | 700 |

Archivos provistos: `SpaceGrotesk-Regular.ttf` (400), `-Medium.ttf` (500),
`-Bold.ttf` (700) y sus `.woff2` web.

## Escala modular — Word / PDF

<!-- [GEN] derivado de tokens.json (font.size, en pt) -->

| Rol | Token | Tamaño | Color | Peso |
|-----|-------|--------|-------|------|
| Título portada | `font.size.coverTitle` | 28 pt | Naranja sobre blanco | Bold |
| H1 | `font.size.h1` | 22 pt | Naranja (o blanco sobre barra) | Bold |
| H2 | `font.size.h2` | 16 pt | Naranja | Bold |
| H3 | `font.size.h3` | 13 pt | Negro | Bold |
| Cuerpo | `font.size.body` | 11 pt | Negro | Regular |
| Caption | `font.size.caption` | 9 pt | Gris texto | Italic |
| Footer | `font.size.footer` | 8 pt | Gris borde | Italic |

Esta escala es de **impresión** y no cambia. La jerarquía completa H1–H6 para
pantalla vive en la escala web de la sección siguiente (cierra el vacío de
`07_gobernanza/analisis-de-vacios.md` §3).

## Escala de pantalla (web) — generada por fórmula

No se escribe a mano: se **deriva**. `tokens.json` guarda solo la base, la razón y
el mapa rol → paso; `scripts/lib/tokens.js` (y su espejo `tokens.py`) calculan los
tamaños. Patrón tomado de Astryx 0.7.17 (MIT).

<!-- [GEN] derivado de tokens.json (font.scale) -->

| Token | Valor | Qué es |
|-------|-------|--------|
| `font.scale.base` | 16 px | Raíz de la escala y tamaño del cuerpo web. 1 rem = 16 px |
| `font.scale.ratio` | 1.25 | Razón entre pasos consecutivos |

**Regla de redondeo (explícita):**

```
tamaño_px  = redondeo al entero más cercano de ( base × razón ^ paso )
tamaño_rem = tamaño_px ÷ base
```

Sin la regla escrita, dos implementaciones dan números distintos: en Python
`round()` redondea al par y en JavaScript `Math.round()` redondea hacia arriba.
Por eso el sistema fija **la mitad hacia arriba**, y `scripts/check-parity.py`
compara los dos cargadores en CI.

**Por qué 1,25.** Los saltos de la escala impresa (28/22/16/13/11/9/8 pt) van de
1,18 a 1,38, y la media geométrica de 11 a 28 pt es **1,263**: 1,25 es el valor
limpio más cercano a lo que la marca ya hacía. Frente a 1,20, cubre H1–H6 más el
paso *display* en menos pasos y su rol más pequeño queda en 13 px; con 1,20 el H6
caería exactamente en el tamaño del cuerpo y el paso siguiente daría 11 px, por
debajo del mínimo legible.

| Paso | Con razón **1,25** | Con razón 1,20 |
|------|--------------------|----------------|
| +5 | **49 px** | 40 px |
| +4 | **39 px** | 33 px |
| +3 | **31 px** | 28 px |
| +2 | **25 px** | 23 px |
| +1 | **20 px** | 19 px |
| 0 | **16 px** | 16 px |
| −1 | **13 px** | 13 px |
| −2 | 10 px (sin rol) | 11 px (sin rol) |

### Mapa de roles

**No es el mapa de Astryx**, donde H4 = base y H6 = 10 px: un H6 de 10 px es
ilegible y un hero necesita un paso por encima de H1.

<!-- [GEN] derivado de tokens.json (font.scale → font.size.web, en px) -->

| Rol | Token | Paso | Tamaño | rem | Interlineado | Familia y uso |
|-----|-------|------|--------|-----|--------------|----------------|
| Display (hero) | `font.size.web.display` | +5 | 49 px | 3.0625 | `font.lineHeight.web.display` = 1.25 | Space Grotesk Bold. Un solo titular de hero por página |
| H1 | `font.size.web.h1` | +4 | 39 px | 2.4375 | `font.lineHeight.web.display` = 1.25 | Space Grotesk Bold. **Un H1 por página** |
| H2 | `font.size.web.h2` | +3 | 31 px | 1.9375 | `font.lineHeight.web.heading` = 1.4 | Space Grotesk Bold. Títulos de sección |
| H3 | `font.size.web.h3` | +2 | 25 px | 1.5625 | `font.lineHeight.web.heading` = 1.4 | Space Grotesk Bold. Subtítulos |
| H4 | `font.size.web.h4` | +1 | 20 px | 1.25 | `font.lineHeight.web.heading` = 1.4 | Space Grotesk Bold |
| H5 | `font.size.web.h5` | 0 | 16 px | 1 | `font.lineHeight.web.body` = 1.5 | Space Grotesk Bold. Al tamaño del cuerpo: se distingue por peso y familia, no por tamaño |
| H6 | `font.size.web.h6` | −1 | 13 px | 0.8125 | `font.lineHeight.web.body` = 1.5 | Space Grotesk Bold, mayúscula con tracking abierto. Etiqueta, nunca párrafo |
| Cuerpo | `font.size.web.body` | 0 | 16 px | 1 | `font.lineHeight.web.body` = 1.5 | Familia de cuerpo. El cuerpo web **es** la base de la escala |
| Caption | `font.size.web.caption` | −1 | 13 px | 0.8125 | `font.lineHeight.web.body` = 1.5 | Familia de cuerpo, gris texto, cursiva |
| Footer | `font.size.web.footer` | −1 | 13 px | 0.8125 | `font.lineHeight.web.body` = 1.5 | Familia de cuerpo, gris borde |

**Suelo del sistema: 12 px.** Ningún rol baja de ahí. El paso −2 (10 px) existe en
la fórmula y deliberadamente **no tiene rol**. Lo verifica `[B6]` en
`scripts/build-skill.js`, que además exige que el cuerpo web sea exactamente la
base y que exista un paso *display* por encima de H1.

> Deuda detectada al escribir esta escala: `04_componentes/web/squarespace/bloque-cifras.html`
> usa `font-size: 11.5px` en las etiquetas de las cifras, por debajo del suelo.
> Está registrado en `07_gobernanza/analisis-de-vacios.md`; corregirlo cambia algo
> visible del sitio, así que es decisión de marca, no de este cambio.

### Interlineado web, por tramos

Se toma de Astryx el criterio de **tramos por tamaño** (no su ajuste a una grilla
de 4 px, que obligaría a un interlineado propio por rol: diez tokens más sin
consumidor). Sin unidad: multiplican al tamaño del rol.

<!-- [GEN] derivado de tokens.json (font.lineHeight.web) -->

| Tramo | Token | Valor | Roles |
|-------|-------|-------|-------|
| Menos de 20 px | `font.lineHeight.web.body` | 1.5 | Cuerpo, H5, H6, caption, footer |
| De 20 a 31 px | `font.lineHeight.web.heading` | 1.4 | H2, H3, H4 |
| 32 px o más | `font.lineHeight.web.display` | 1.25 | H1, display |

Los interlineados de **impresión** (`font.lineHeight.tight` 1.15 y
`font.lineHeight.body` 1.3) no cambian.

> **[POR CONFIRMAR] Interlineado de los títulos grandes en el sitio.** El CSS
> vigente de Squarespace usa `line-height: 1.0` en `h1` y `1.05` en `h2`, más
> apretado que el tramo de 1.25. Son valores *display* deliberados, y el sitio en
> vivo está fuera del alcance de este cambio: **no se tocan aquí**. Decisión
> pendiente: unificar el CSS al tramo del sistema, o declarar un tramo *display*
> propio de FUCAI más apretado y tokenizarlo.


## Interlineado y tracking

<!-- [GEN] derivado de tokens.json (font.lineHeight, font.tracking) -->

| Token | Valor | Uso |
|-------|-------|-----|
| `font.lineHeight.tight` | 1.15 | Mínimo de cuerpo |
| `font.lineHeight.body` | 1.3 | Recomendado de cuerpo |
| `font.tracking.display` | −0.02 | Títulos > 40 pt (−1 a −2 %) |

## Reglas tipográficas

1. Space Grotesk **solo** en títulos/encabezados.
2. Sin subrayado en cuerpo (reservado a hipervínculos).
3. Cursivas solo: citas, nombres científicos, palabras en lengua indígena (1ª
   mención), pilares y slogan.
4. **Nunca más de 4 palabras seguidas en mayúsculas.**
5. Alineación de cuerpo: justificada o a la izquierda; centrado solo en portadas.
6. Tras un título: ≥ 12 pt de espaciado (ver `espaciado-y-layout.md`).

## Fuentes en web

Titulares: cargar **Space Grotesk** (`tipografia/*.woff2`) o Google Fonts; respaldo
Arial Black/sans-serif. Tracking levemente negativo en H1 grandes. En **AppSheet**
los titulares usan **Roboto**: Space Grotesk no está disponible en la plataforma.

> **[POR CONFIRMAR] Qué fuente lleva el cuerpo en web.** Conviene resolverlo antes
> de seguir construyendo fichas web. El skill dice «cuerpo Calibri, o el
> sans-serif nativo del sistema (o Calibri/Carlito si se cargan)», y **Calibri no
> es una fuente web**: no se puede servir (licencia Microsoft) y solo aparece si la
> máquina de quien visita la tiene instalada. Hoy el sitio resuelve la
> contradicción importando **Carlito** desde Google Fonts.
>
> | Opción | Peso de página | Qué se gana | Qué se pierde |
> |--------|----------------|-------------|---------------|
> | **Carlito alojada** — lo que hace hoy el bloque 1 del CSS: 4 caras (regular, negrita y sus cursivas) | **≈ 328 KB** de woff2 en el subconjunto *latin*; **≈ 378 KB** sumando *latin-ext*. Medido el 2026-12-03 contra Google Fonts | La web se ve métricamente igual que el informe en Word: Carlito es el sustituto métrico de Calibri | Casi un tercio de megabyte y una petición a un tercero antes de pintar texto |
> | **Pila del sistema** — `system-ui`, y Carlito/Calibri solo si ya están instaladas | **0 KB** | Texto instantáneo, sin petición externa ni dependencia de Google | La web deja de ser métricamente idéntica a los documentos |
>
> **Recomendación: pila del sistema para el cuerpo; Carlito solo si FUCAI decide
> que la coincidencia exacta con los documentos manda.** El argumento no es
> estético: 328 KB de tipografía de cuerpo pesan justo donde el ancho de banda es
> escaso, que es donde están los territorios que FUCAI acompaña. Space Grotesk sí
> se carga, porque los titulares son la marca y son pocos glifos; el cuerpo no lo
> necesita. Si se elige la pila del sistema hay que reducir el bloque 1 de
> `04_componentes/web/squarespace/fucai-custom.css`. Registrado en
> `07_gobernanza/analisis-de-vacios.md`.
