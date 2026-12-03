# FUCAI — Sistema de color (Manual v1.1)

La paleta tiene raíz territorial: naranja = tierra, energía, fuego; arena = territorios áridos de La Guajira y suelos amazónicos; verde = la selva y la vida. El color es narrativo y se usa con mesura.

## Paleta principal — 3 colores de marca + 2 neutros

| Nombre | Rol | Pantone | HEX | RGB · CMYK | Uso |
|--------|-----|---------|-----|------------|-----|
| Naranja FUCAI | Primario | 1665 XGC | `#E94513` | 233,69,19 · 0/70/92/0 | Encabezados, acentos, botones, barras, encabezados de tabla, logo, serie de datos primaria |
| Arena / Crema | Secundario | 11-0105 TPG | `#EDE8D3` | 237,232,211 · 0/2/11/7 | Fondos suaves, filas alternas, secciones, **calidez** |
| Verde Amazónico | Terciario | 18-0135 TCX | `#2D6A4F` | 45,106,79 · 75/0/53/58 | **Solo territorio/naturaleza/medio ambiente** — acentos, etiquetas, gráficas de impacto territorial |
| Blanco | Neutro | 11-0601 TCX | `#FFFFFF` | 255,255,255 | Fondo principal; texto sobre fondos oscuros |
| Negro | Neutro | — | `#000000` | 0,0,0 | Texto sobre fondos claros. Nunca color de marca ni serie de datos |

**El verde no es intercambiable con el naranja.** Verde solo en contextos de territorio/naturaleza.

## Paleta secundaria — tintes (50% de cada color de marca)
Los tintes se derivan **solo** de los tres colores de marca, nunca de los neutros.

| Nombre | Origen | HEX | Uso |
|--------|--------|-----|-----|
| Naranja claro | Naranja 50% | `#F4A28A` | **Solo fondo** de llamadas/cajas con texto oscuro, o acento sobre fondo oscuro. Con blanco: 2:1 — nunca texto, ícono ni hover de acción |
| Naranja oscuro | Extremo de rampa | `#C13A10` | **Hover/activo de acciones** (botones/enlaces; 5.4:1 con blanco), sombra, profundidad |
| Arena claro | Arena 50% | `#F6F3E9` | Filas alternas, cajas informativas, separadores |
| Verde claro | Verde 50% | `#74B597` | **Solo fondo** de secciones ambientales y badges, con texto oscuro. Con blanco: 2.4:1 — nunca color de texto |

## Grises de soporte tipográfico (NO son colores de marca)
Funcionales: texto secundario, bordes, separadores. Nunca como acento visual.
`#333333` texto secundario/captions/footers · `#666666` bordes/separadores · `#CCCCCC` líneas muy sutiles, bordes de celda secundarios · (rampa) `#999999` etiquetas de eje · `#E8E8E8` rellenos sutiles de tabla.

## Proporción 60-25-10-5
60% blanco/arena · 25% naranja · 10% verde (territorio) · 5% negro/grises. Naranja y verde son acentos, nunca fondos generales. Esta proporción es lo que hace una pieza minimalista y sofisticada a la vez.

## Combinaciones autorizadas fondo/texto

<!-- [GEN] contraste calculado desde tokens.json (WCAG 2.x) — lo verifica build-skill.js -->

| Fondo | Texto | Contraste (calculado WCAG) | Uso |
|-------|-------|-----------|-----|
| Blanco (`color.blanco`) | Negro (`color.negro`) | 21:1 | Cuerpo de texto |
| Blanco (`color.blanco`) | Naranja (`color.naranja`) | 3.9:1 | **Solo H1/H2 — nunca cuerpo** |
| Blanco (`color.blanco`) | Verde (`color.verde`) | 6.4:1 | Títulos de secciones de territorio/ambiente |
| Naranja (`color.naranja`) | Blanco (`color.blanco`) | 3.9:1 | **Solo encabezados grandes/portadas — nunca cuerpo** |
| Naranja oscuro (`color.naranja-oscuro`) | Blanco (`color.blanco`) | 5.4:1 | Hover/activo de acciones ✓ |
| Verde (`color.verde`) | Blanco (`color.blanco`) | 6.4:1 | Secciones de impacto ambiental, etiquetas |
| Arena (`color.arena`) | Negro (`color.negro`) | 17.1:1 | Infografías, banners |
| Arena (`color.arena`) | Gris texto (`color.gris-texto`) | 10.3:1 | Texto secundario sobre banda arena (slogan) |
| Arena (`color.arena`) | Verde (`color.verde`) | 5.2:1 | Badges sobre fondos cálidos |
| Arena (`color.arena`) | Naranja (`color.naranja`) | 3.2:1 | **Solo títulos grandes en negrita — nunca cuerpo/captions** |
| Negro (`color.negro`) | Blanco (`color.blanco`) | 21:1 | Alto contraste, pósters |
| Arena claro (`color.arena-claro`) | Gris texto (`color.gris-texto`) | 11.4:1 | Filas alternas, cajas informativas |

**Disciplina de contraste:** naranja↔blanco es 3.9:1 y naranja↔arena 3.2:1 → pasan WCAG solo para texto grande en negrita. **Nunca** texto blanco tamaño cuerpo sobre naranja, ni naranja tamaño cuerpo sobre blanco o arena. Los tintes al 50 % (naranja claro `#F4A28A`, verde claro `#74B597`) son **superficies**: nunca color de texto ni de ícono; el hover de acciones es naranja oscuro `#C13A10`. Mínimos: 3:1 títulos, 4.5:1 cuerpo. Nunca solo color para transmitir info (añade ícono/forma). *(Cifras calculadas con la fórmula WCAG desde los tokens del sistema de diseño, 2026-08; sustituyen a las del Manual.)*

## Rampas de visualización de datos
Una serie → rampa naranja. Serie de territorio → rampa verde. Ejes/líneas/etiquetas → neutros. Nunca colores fuera de estas rampas.

- Naranja: `#C13A10 #E94513 #F06A3E #F4A28A #F8C4AE #F6F3E9 #FBF9F3`
- Verde (solo territorio): `#1B4032 #2D6A4F #4E8A6F #74B597 #A0D0B8 #C8E4D5 #EDE8D3`
- Neutros: `#000000 #333333 #666666 #999999 #CCCCCC #E8E8E8 #FFFFFF`

Reglas: sin azul/rojo/morado/amarillo; máx. 3 tonos por gráfico sin justificación; tonos claros nunca como serie principal; negro nunca como serie; sin degradados en barras/sectores; resalta un dato clave en `#E94513` y atenúa el resto a `#CCCCCC`.

## Estados: el éxito no es verde

**FUCAI no celebra con color; colorea lo que pide atención.**

| Estado | Token | Ícono | Etiqueta | Claro | Oscuro |
|--------|-------|-------|----------|-------|--------|
| Aprobado / Completo / Enviado | `state.success` | check | «Aprobado» | `#000000` | `#EDE8D3` |
| Pendiente / En preparación | `state.pending` | reloj | «Pendiente» | `#666666` | `#999999` |
| Requiere atención / Vence pronto | `state.attention` | triángulo | «Revisar» | `#E94513` | `#F4A28A` |
| Rechazado / Vencido | `state.critical` | círculo con aspa | «Rechazado» | `#C13A10` | `#E94513` |

Por qué el éxito **no** es verde, aunque sea la convención universal: el verde es
exclusivo de territorio por regla del Manual v1.1, y en las apps de FUCAI ambas
cosas conviven —un módulo de chagras tiene registros territoriales *y* registros
aprobados—. Si el verde significa las dos cosas, deja de significar cualquiera. Y
no cuesta nada, porque el estado ya debía llevar forma y palabra por
accesibilidad: un check negro junto a «Aprobado» se lee perfectamente.

Tres reglas que acompañan: **forma + palabra siempre**; **el color va en el
ícono** (la etiqueta se escribe en negro, porque el naranja sobre blanco da
3.9:1 y el cuerpo exige 4.5:1); y **sin rojo ni azul genéricos** — lo grave se
dice con el tono cálido más oscuro de la paleta.

## Qué pasos de la rampa pueden llevar una serie

La rampa tiene siete pasos, pero **no los siete sirven para una serie**: un paso
solo vale si alcanza ≥ 3:1 contra la superficie de la página, se distingue del
paso anterior (≥ 1.25:1) y no es el negro.

| Rampa | Sobre fondo claro | Sobre fondo oscuro |
|-------|-------------------|--------------------|
| Naranja (serie general) | pasos 1–3 | pasos 1–6 |
| Verde (solo territorio) | pasos 1–3 | pasos 2–6 |
| Neutral (ejes y etiquetas) | pasos 2–3 | pasos 3–6 |

Dos cosas que conviene retener: **las rampas no cambian de valores en modo
oscuro** —los mismos tonos funcionan sobre negro—, y sobre negro hay **más**
pasos utilizables que sobre blanco, porque la paleta de FUCAI es cálida y clara.
El paso 7 nunca es serie en ningún caso. En oscuro el verde arranca en el paso 2,
porque `#1B4032` queda en 1.83:1 contra el negro.

## Impresión y modo oscuro
CMYK naranja **0/70/92/0** (Pantone 1665 XGC); verde **75/0/53/58**. Siempre CMYK para offset. Sangrado 3 mm; PDF/X-4 o PDF/X-1a con fuentes incrustadas; 300 dpi. Modo oscuro: fondo negro, texto arena `#EDE8D3`.
