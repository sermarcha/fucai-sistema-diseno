# Formatos de redes sociales — FUCAI

> Qué lienzo usa cada pieza, de dónde sale su medida y cuándo caduca. Los valores
> mandan desde `03_tokens/tokens.json` (grupo `social.*`); aquí se narran y se
> publican sus equivalencias calculadas. Estado: **borrador**.

## La regla que ordena este documento

**Las medidas de plataforma no son decisiones de FUCAI.** Son hechos de una
empresa ajena, cambian sin avisar y caducan en silencio. Por eso cada formato
guarda, junto a su medida, **de dónde salió y cuándo se comprobó**, y `[B12]` en
`scripts/build-skill.js` falla si a alguno le falta ese dato y avisa cuando pasa
de doce meses.

<!-- medidas-libres: el 1080 × 1350 de abajo es el contraejemplo, no un lienzo -->
No es una precaución teórica. El repositorio traía nueve tamaños en prosa
(`skill/fucai-branding/references/canva.md`) sin una sola fuente. Al comprobarlos
el **2026-12-03** contra la documentación de Meta, el lienzo principal estaba
desactualizado: Meta recomienda **1440 × 1800**, no el 1080 × 1350 que el
repositorio daba por bueno desde 2026-07.

## Los lienzos se nombran por geometría, no por red

Un lienzo 4:5 sirve igual en Instagram y en Facebook. Llamarlo `igFeed` ataría la
marca a una plataforma concreta, y FUCAI ya tiene un sitio a punto de migrar de
Squarespace a Shopify: el sistema no vuelve a cometer esa dependencia. Cuatro
lienzos cubren todo lo que FUCAI publica.

<!-- [GEN] derivado de tokens.json (social.formato.*) -->

| Lienzo | Token | Ancho | Alto | Proporción | Procedencia |
|--------|-------|-------|------|------------|-------------|
| **Vertical** (default del feed) | `social.formato.vertical.ancho` · `social.formato.vertical.alto` | 1440 px | 1800 px | 4:5 | ✅ Verificado — guía de anuncios de Meta |
| **Cuadrado** (excepción) | `social.formato.cuadrado.ancho` · `social.formato.cuadrado.alto` | 1440 px | 1440 px | 1:1 | ⚠ `[POR CONFIRMAR]` — Meta no publica resolución para 1:1 |
| **Completo** (historias, reels, video) | `social.formato.completo.ancho` · `social.formato.completo.alto` | 1080 px | 1920 px | 9:16 | ⚠ `[POR CONFIRMAR]` — la ficha de Meta exige sesión iniciada |
| **Enlace** (previsualización `og:image`) | `social.formato.enlace.ancho` · `social.formato.enlace.alto` | 1200 px | 630 px | 1,91:1 | ✅ Verificado — documentación de Meta para desarrolladores |

> La columna «Proporción» es una etiqueta de lectura, no un valor guardado: se
> deduce de ancho y alto, que son las celdas que sí verifica el build. No se
> guarda dos veces lo que se puede calcular.

### Qué lienzo va en cada red

Esta tabla **no** se verifica mecánicamente: depende de qué cuentas tenga FUCAI
abiertas, y eso vive en `canales/inventario.md`, que sigue sin diligenciar.

| Red | Pieza | Lienzo |
|-----|-------|--------|
| Instagram · Facebook | Carrusel, post de relato, dato héroe | Vertical |
| Instagram | Pieza compuesta para la cuadrícula del perfil | Cuadrado |
| Instagram · Facebook · TikTok · WhatsApp (estado) | Historia, reel, video corto | Completo |
| Sitio web (cualquier plataforma) | Imagen al compartir un enlace | Enlace |

> [POR CONFIRMAR: LinkedIn y X tienen ficha de canal en `canales/` pero no entran
> todavía en esta tabla, porque `canales/inventario.md` aún no dice si son cuentas
> activas. Ningún token sin consumidor: si una red no se usa, su lienzo no entra.]

## Zonas seguras

La zona segura es la franja que **la interfaz de la aplicación tapa**: nombre de
cuenta y controles arriba, campo de respuesta y botones abajo. Ahí no va texto, ni
logo, ni el rostro de nadie.

Se guardan como **fracción del alto**, no en píxeles, porque la fracción sigue
valiendo cuando la plataforma cambia la resolución recomendada y el píxel no.

<!-- [GEN] derivado de tokens.json (social.formato.*.zonaSegura) -->

| Lienzo | Arriba | Abajo | Por qué |
|--------|--------|-------|---------|
| Vertical | `social.formato.vertical.zonaSegura.arriba` = 0 | `social.formato.vertical.zonaSegura.abajo` = 0 | El feed no superpone interfaz sobre la pieza |
| Cuadrado | `social.formato.cuadrado.zonaSegura.arriba` = 0 | `social.formato.cuadrado.zonaSegura.abajo` = 0 | Igual que el vertical |
| Completo | `social.formato.completo.zonaSegura.arriba` = 0.14 | `social.formato.completo.zonaSegura.abajo` = 0.2 | `[POR CONFIRMAR]` Nombre de cuenta arriba; respuesta y compartir abajo |
| Enlace | `social.formato.enlace.zonaSegura.arriba` = 0.05 | `social.formato.enlace.zonaSegura.abajo` = 0.05 | `[POR CONFIRMAR]` Cada red recorta la tarjeta de enlace a su manera |

**Hay un recorte que no es zona segura y se olvida siempre:** en la cuadrícula del
perfil de Instagram, una pieza vertical se muestra **recortada a 1:1**. El elemento
focal se compone dentro del cuadrado central, o se pierde justo donde más gente lo ve.

## La marca en pantalla pequeña

Tres mínimos, los tres en **fracciones del lienzo** y los tres `[POR CONFIRMAR]`:
son decisiones de marca, no datos de plataforma.

<!-- [GEN] derivado de tokens.json (social.marca.*) -->

| Mínimo | Token | Fracción | De qué es fracción |
|--------|-------|----------|--------------------|
| Ancho del logo | `social.marca.logoMinAncho` | 0.1 | Del ancho del lienzo |
| Altura del texto sobre imagen | `social.marca.textoMin` | 0.03 | Del ancho del lienzo |
| Margen del borde | `social.marca.margen` | 0.05 | Del lado corto del lienzo |

<!-- medidas-libres: se vuelve a citar el 1080 × 1350 obsoleto como ejemplo -->
**Por qué fracciones y no píxeles.** Lo que decide si un logo se lee es el tamaño
con el que la pieza se **renderiza** en el teléfono de quien mira, y eso es
proporcional al lienzo. Una fracción vale igual en 1080 que en 1440; un número en
píxeles deja de valer en cuanto la plataforma cambia su recomendación —que es
exactamente lo que acaba de pasar con el 1080 × 1350.

**De dónde sale el 10 % del logo.** No es gusto: `02_identidad-visual/logo/manual-de-logo.md`
recomienda no bajar de ~96 px de ancho en pantalla, y el 10 % cumple ese piso en
**todos** los lienzos del sistema. Un 8 % lo incumpliría en el lienzo de 1080.

### Equivalencias calculadas

No se escriben a mano: las calcula y las verifica `[B12]` en cada build.

<!-- [B12] equivalencias calculadas desde social.marca.* y social.formato.* -->

| Lienzo | Logo mínimo | Texto mínimo | Margen |
|--------|-------------|--------------|--------|
| Vertical | 144 px | 43 px | 72 px |
| Cuadrado | 144 px | 43 px | 72 px |
| Completo | 108 px | 32 px | 54 px |
| Enlace | 120 px | 36 px | 32 px |

El **área de protección del logo** no está aquí y no se sustituye por el margen:
sigue siendo la altura de la «F» por cada lado (`manual-de-logo.md`) y manda
cuando resulta mayor que el margen.

## Reglas transversales de pieza

Valen en los cuatro lienzos y no se renegocian por formato:

- **Un elemento focal por pieza.** Si necesita foto, dato, ícono y textura, son dos piezas.
- **Proporción 60-25-10-5**, medida sobre la pieza completa —o sobre el carrusel
  completo, cuando es carrusel (`carrusel.md`).
- **Verde solo en territorio.** Nunca como color general de una pieza.
- **Space Grotesk solo en titulares**; cuerpo en Carlito.
- **Nunca tapar un rostro** con texto, logo o degradado.
- **Texto sobre foto solo con degradado** y contraste ≥ 4.5:1 (`06_accesibilidad/`).
- **El logo es logo**, nunca textura ni trazo decorativo.

## Producción de imprenta

Vive en el mismo sitio que lo anterior y por la misma razón: eran números sueltos
en prosa. Ahora son `print.*` y los verifica el build.

<!-- [GEN] derivado de tokens.json (print.*) -->

| Parámetro | Token | Valor |
|-----------|-------|-------|
| Sangrado por lado | `print.sangrado` | 3 mm |
| Margen de seguridad | `print.margenSeguridad` | 5 mm `[POR CONFIRMAR]` |
| Resolución mínima de imagen | `print.resolucion` | 300 dpi |
| Espacio de color | `print.perfilColor` | CMYK |
| Formato de entrega | `print.formatoEntrega` | PDF/X-4 o PDF/X-1a con fuentes incrustadas |

Esto es **imprenta**, no documento de oficina: un `.docx` se imprime en una
impresora de escritorio y no lleva sangrado ni perfil de color. El margen de
seguridad es el único valor nuevo, y es una recomendación: no venía en el Manual.

## Cuándo volver a comprobar

En cada build, `[B12]` avisa de los formatos verificados hace más de doce meses y
de los que siguen `[POR CONFIRMAR]`. El aviso **no rompe el build** a propósito:
una medida caducada no es culpa de quien abre el PR de hoy, pero tiene que verse.

Para cerrar un `[POR CONFIRMAR]`: abre la fuente que el token declara en
`$extensions.fucai.fuente`, comprueba el número, y actualiza `verificado` y
`estado` en `03_tokens/tokens.json`.
