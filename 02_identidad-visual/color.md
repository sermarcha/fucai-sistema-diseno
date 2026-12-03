# Color — FUCAI

> Narrativa y reglas de uso de la paleta. **La autoridad de los valores es
> `03_tokens/tokens.json`** (primitivos en `color.*`, semánticos en `surface.*`,
> `brand.*`, `accent.*`, `text.*`). Las tablas de valores están marcadas `[GEN]`:
> hoy se rellenan con los tokens vigentes; en el futuro un script las regenerará.

## Raíz territorial de la paleta

El color es narrativo y se usa con mesura: **naranja** = tierra, energía, fuego;
**arena** = territorios áridos de La Guajira y suelos amazónicos; **verde** = la
selva y la vida. El verde **no** es intercambiable con el naranja: aparece solo
en contextos de territorio, naturaleza y medio ambiente.

## Proporción 60-25-10-5

60 % blanco/arena · 25 % naranja · 10 % verde (solo territorio) · 5 % negro/grises.
Naranja y verde son **acentos**, nunca fondos generales. Esta proporción es lo que
hace una pieza minimalista y sofisticada a la vez (ver `01_fundamentos/principios-de-diseno.md`).

## Paleta de marca

<!-- [GEN] derivado de tokens.json (color.* → HEX); RGB/CMYK/Pantone desde Manual v1.1 -->

| Token | Nombre | HEX | RGB | CMYK | Pantone | Rol |
|-------|--------|-----|-----|------|---------|-----|
| `color.naranja` | Naranja FUCAI | #E94513 | 233,69,19 | 0/70/92/0 | 1665 XGC | Primario |
| `color.arena` | Arena / Crema | #EDE8D3 | 237,232,211 | 0/2/11/7 | 11-0105 TPG | Secundario / calidez |
| `color.verde` | Verde Amazónico | #2D6A4F | 45,106,79 | 75/0/53/58 | 18-0135 TCX | Terciario (solo territorio) |
| `color.blanco` | Blanco | #FFFFFF | 255,255,255 | 0/0/0/0 | 11-0601 TCX | Neutro / fondo |
| `color.negro` | Negro | #000000 | 0,0,0 | 0/0/0/100 | — | Neutro / texto |

## Tintes (50 %) y sombra

<!-- [GEN] derivado de tokens.json (color.*) -->

| Token | Nombre | HEX | Uso |
|-------|--------|-----|-----|
| `color.durazno` | Naranja claro | #F4A28A | **Solo fondo** de llamadas/cajas (texto oscuro encima) o acento sobre oscuro; nunca texto ni hover sobre claro |
| `color.arena-claro` | Arena claro | #F6F3E9 | Filas alternas, cajas informativas |
| `color.verde-claro` | Verde claro | #74B597 | **Solo fondo** de secciones ambientales y badges (texto oscuro encima); nunca color de texto |
| `color.naranja-oscuro` | Naranja oscuro | #C13A10 | Hover de acciones (`accent.hover`), sombra, profundidad |

**Regla de tintes:** los tintes al 50 % (durazno, verde-claro) rinden ~2:1 contra
blanco: son **superficies**, no tintas de texto ni de ícono. El hover de acciones
sobre fondo claro es `accent.hover` (naranja oscuro, 5.4:1 con texto blanco).

## Grises de soporte (no son color de marca)

<!-- [GEN] derivado de tokens.json (color.*) -->

| Token | HEX | Uso |
|-------|-----|-----|
| `color.gris-texto` | #333333 | Texto secundario, captions, footers |
| `color.gris-borde` | #666666 | Bordes y separadores |
| `color.gris-medio` | #999999 | Etiquetas de eje en gráficas |
| `color.gris-linea` | #CCCCCC | Líneas sutiles, datos atenuados |
| `color.gris-relleno` | #E8E8E8 | Rellenos sutiles de tabla/celda |

## Combinaciones autorizadas y contraste

<!-- [GEN] contraste calculado desde tokens.json (WCAG 2.x) — lo verifica build-skill.js -->

| Fondo | Texto | Contraste | Uso |
|-------|-------|-----------|-----|
| Blanco (`color.blanco`) | Negro (`color.negro`) | 21:1 | Cuerpo de texto |
| Blanco (`color.blanco`) | Naranja (`color.naranja`) | 3.9:1 | **Solo H1/H2 — nunca cuerpo** |
| Blanco (`color.blanco`) | Verde (`color.verde`) | 6.4:1 | Títulos de secciones de territorio |
| Naranja (`color.naranja`) | Blanco (`color.blanco`) | 3.9:1 | **Solo encabezados grandes / portadas pptx** |
| Naranja oscuro (`color.naranja-oscuro`) | Blanco (`color.blanco`) | 5.4:1 | Hover/activo de acciones |
| Verde (`color.verde`) | Blanco (`color.blanco`) | 6.4:1 | Secciones de impacto ambiental |
| Arena (`color.arena`) | Negro (`color.negro`) | 17.1:1 | Infografías, banners |
| Arena (`color.arena`) | Gris texto (`color.gris-texto`) | 10.3:1 | Texto secundario sobre banda arena |
| Arena claro (`color.arena-claro`) | Gris texto (`color.gris-texto`) | 11.4:1 | Filas alternas, cajas |

Disciplina (detalle en `06_accesibilidad/estandar-accesibilidad.md`): mínimo 3:1
para títulos, 4.5:1 para cuerpo. Naranja↔blanco (3.9:1) y naranja↔arena (3.2:1)
**solo** en texto grande en negrita — nunca cuerpo ni captions. Nunca transmitir
información solo por color.

> Nota: estas cifras se calculan con la fórmula WCAG desde los tokens (no se
> copian del Manual). Si un primitivo cambia, `scripts/build-skill.js` detecta la
> deriva de esta tabla.

## Reglas duras de superficie (ya en tokens)

- **Word/Docs: fondo de página SIEMPRE blanco**, portada y contraportada incluidas
  (`surface.page.docx`). La calidez entra por la **banda arena** (`surface.warmth.docx`),
  nunca por un fondo naranja a sangre.
- **Naranja de fondo solo en portadas/secciones/cierres de PowerPoint/Slides**
  (`surface.title.pptx`).

## Colores semánticos de estado

El principio, antes que la tabla:

> **FUCAI no celebra con color. Colorea lo que pide atención.**

De ahí sale la única decisión difícil de este grupo, y conviene dejarla explicada
para que nadie la revierta por intuición: **el éxito no es verde.**

### Por qué el éxito no es verde

El verde es el candidato universal para «aprobado», y aun así aquí no entra. Tres
razones, en orden de peso:

1. **El verde es exclusivo de territorio por regla del Manual v1.1.** No es una
   preferencia del sistema de diseño: es una regla de marca, repetida en la
   paleta, en las rampas de datos, en la iconografía y en el skill.
2. **En las apps de FUCAI las dos cosas conviven.** Un módulo de monitoreo de
   chagras tiene registros territoriales *y* registros aprobados. Si el verde
   significa las dos cosas, deja de significar cualquiera de ellas.
3. **La alternativa no cuesta nada.** El estado se comunica con forma y palabra
   —es una regla dura de accesibilidad, no un adorno—, así que el color es
   refuerzo, no mensaje. Un check negro junto a la palabra «Aprobado» se lee
   perfectamente.

La descartada por completitud: teñir de verde solo los éxitos no territoriales.
Eso obliga a quien construye una vista a preguntarse de qué habla el registro
antes de elegir un color, que es exactamente el tipo de criterio humano que el
sistema de tokens existe para eliminar.

### Los cuatro estados

El color vive en el **ícono**, no en la etiqueta: la etiqueta va siempre en
`text.body`, porque el naranja sobre blanco da 3.9:1 y no alcanza el 4.5:1 que
exige el texto de cuerpo. El ícono sí, porque como componente no textual su
umbral es 3:1.

<!-- [B11] estados calculados desde tokens.json y temas/*.json — los verifica build-skill.js -->

| Estado | Token | Forma (ícono) | Palabra | Color en claro | Color en oscuro |
|--------|-------|---------------|---------|----------------|-----------------|
| Aprobado, completo, enviado | `state.success` | check | «Aprobado» · «Completo» · «Enviado» | Negro (21:1) | Arena (17.1:1) |
| Pendiente, en preparación | `state.pending` | reloj | «Pendiente» · «En preparación» | Gris borde (5.7:1) | Gris medio (7.4:1) |
| Requiere atención, vence pronto | `state.attention` | triángulo | «Revisar» · «Vence pronto» | Naranja (3.9:1) | Durazno (10.4:1) |
| Rechazado, vencido, error | `state.critical` | círculo con aspa | «Rechazado» · «Vencido» | Naranja oscuro (5.4:1) | Naranja (5.3:1) |

En modo oscuro la lógica se invierte de forma coherente: el éxito se afirma en el
color del cuerpo del tema (arena) y **la gravedad crece con la saturación**
—durazno para atención, naranja para lo crítico—, al revés que en claro, donde
crece con la oscuridad.

### Reglas duras

1. **El estado nunca se comunica solo con color.** Siempre forma + palabra. No es
   una recomendación: `[B11]` falla si un estado de la tabla deja de declarar las
   dos cosas.
2. **Ningún estado es verde**, en ningún tema. También lo verifica `[B11]`, y por
   eso esta decisión no depende de que alguien la recuerde dentro de seis meses.
3. **La etiqueta va en `text.body`.** El color es del ícono.
4. `state.critical` comparte hex con `accent.hover` y **no es un descuido**: el
   hover es un estado transitorio de un control bajo el cursor, y esto es un
   estado persistente de un dato, con su ícono y su palabra. Nunca aparecen en el
   mismo sitio ni se leen igual. Es la misma frontera que separa el anillo de
   foco de una sombra de «seleccionado» (ver `forma-y-profundidad.md`).
5. La paleta **sigue excluyendo** rojo, azul, morado y amarillo genéricos. Lo
   grave se dice con el tono cálido más oscuro, no con un rojo de semáforo.

> Los íconos concretos de cada estado y su equivalente en AppSheet se definen en
> el registro semántico de iconografía (Entrega B). Esta tabla fija la **forma**
> que debe tener cada uno; el archivo `.svg` llega después.

## Visualización de datos

Una serie → **rampa naranja**; serie de territorio/naturaleza → **rampa verde**;
ejes/líneas/etiquetas → **rampa neutral**. Sin azul/rojo/morado/amarillo; máx. 3
tonos por gráfico; resalta un dato clave en naranja y atenúa el resto a
`color.gris-linea`. Las rampas viven en `03_tokens/tokens.json` (`dataviz.ramp.*`) y
las consumen los generadores (p. ej. `scripts/generators/fucai_xlsx.py` →
`RAMP_ORANGE`, `RAMP_GREEN`, `RAMP_NEUTRAL`).

<!-- [GEN] derivado de tokens.json (dataviz.ramp.*) -->

| Rampa | 1 (oscuro) | 2 | 3 | 4 | 5 | 6 | 7 (claro) |
|-------|-----------|---|---|---|---|---|-----------|
| Naranja — serie general | #C13A10 | #E94513 | #F06A3E | #F4A28A | #F8C4AE | #F6F3E9 | #FBF9F3 |
| Verde — **solo territorio/naturaleza** | #1B4032 | #2D6A4F | #4E8A6F | #74B597 | #A0D0B8 | #C8E4D5 | #EDE8D3 |
| Neutral — ejes/líneas/etiquetas | #000000 | #333333 | #666666 | #999999 | #CCCCCC | #E8E8E8 | #FFFFFF |

Reglas: los tonos claros nunca como serie principal; el negro nunca como serie; sin
degradados en barras ni sectores. El verde es **exclusivo de territorio/naturaleza**,
nunca sustituto del naranja.

### Qué pasos sirven como serie, y en qué tema

La rampa tiene siete pasos, pero **no los siete sirven para una serie**. Un paso
puede llevar una serie solo si:

1. alcanza **≥ 3:1** contra la **superficie de página del tema** (umbral WCAG 2.2
   para componentes no textuales), y
2. se distingue del paso anterior de la ventana con **≥ 1.25:1**, y
3. no es el negro (regla de marca: el negro nunca es serie, por mucho contraste
   que tenga).

El umbral de 1.25 no es arbitrario. Medido sobre la paleta, los pares contiguos
confusos son exactamente tres —naranja 6↔7 (1.05), verde 6↔7 (1.10) y neutral
6↔7 (1.23)— y el mínimo de todos los demás pares es 1.27. Un umbral de 1.25
separa unos de otros sin tocar ninguno más.

<!-- [B8] ventana de serie calculada desde tokens.json y temas/*.json — la verifica build-skill.js -->

| Rampa | Tema claro (superficie blanca) | Tema oscuro (superficie negra) |
|-------|--------------------------------|--------------------------------|
| Naranja — serie general | pasos 1–3 | pasos 1–6 |
| Verde — solo territorio | pasos 1–3 | pasos 2–6 |
| Neutral — ejes y etiquetas | pasos 2–3 | pasos 3–6 |

`tienda-fucai` y `cobranding-naane` usan la paleta FUCAI por la decisión 2026-06,
así que su ventana es la del tema claro.

Los pasos **fuera de la ventana no desaparecen**: son rellenos y fondos, con texto
oscuro encima. Lo que no pueden es ser la línea, la barra o el sector que
representa una serie.

### Modo oscuro: las rampas no cambian, cambia la ventana

Esto cierra el vacío «las rampas de visualización de datos no se re-especifican
para fondo negro» de `07_gobernanza/analisis-de-vacios.md` §3, y lo cierra con un
resultado que conviene leer despacio:

> **Las rampas no necesitan valores distintos en oscuro.** Los mismos veintiún
> primitivos funcionan sobre negro. Lo que cambia con la superficie es **cuántos
> pasos pueden llevar una serie**, y eso es lo que nunca estuvo escrito.

Y cambia a favor: sobre negro hay **más** tonos utilizables que sobre blanco
—seis contra tres en la rampa naranja— porque la paleta de FUCAI es cálida y
clara, y una paleta clara rinde más contra un fondo oscuro que contra uno blanco.

Tres consecuencias prácticas:

- **En oscuro, la serie empieza por el paso 1 de la rampa naranja igual que en
  claro.** No hay que invertir el orden ni aprenderse dos convenciones: el índice
  1→7 sigue yendo de oscuro a claro en los dos temas.
- **El paso 7 nunca es serie, en ningún tema.** Es la cola casi indistinguible de
  su vecino (y, en la rampa neutral, literalmente la superficie de la página).
- **En oscuro, el verde arranca en el paso 2.** `color.verde-oscuro` (#1B4032)
  queda en 1.83:1 contra el negro: invisible. Sigue siendo válido como relleno en
  piezas claras, no como serie en oscuro.

Lo verifica `[B8]` en `scripts/build-skill.js`, que recalcula la ventana desde los
tokens y los temas en cada build y falla si la tabla de arriba deja de coincidir.
Si mañana se añade un tema con otra superficie, la ventana se calcula sola.
