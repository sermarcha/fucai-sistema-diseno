# Estándar de accesibilidad — FUCAI

> Cómo FUCAI garantiza que sus piezas sean usables por todas las personas. Los
> umbrales de contraste se cruzan con los tokens de color
> (`03_tokens/tokens.json`, `02_identidad-visual/color.md`). Tablas marcadas `[GEN]`.

## Nivel objetivo

**WCAG 2.2, nivel AA**, como mínimo, en web y AppSheet; el mismo criterio de
contraste y claridad guía documentos y presentaciones. (El nivel AA se deriva de
los umbrales documentados: 4.5:1 para cuerpo.)

## Contraste mínimo

- **Cuerpo de texto:** ≥ **4.5:1**.
- **Títulos grandes / texto en negrita ≥ 24 px (o ≥ 19 px bold):** ≥ **3:1**.
- **Componentes de interfaz y estados de foco:** ≥ **3:1** contra el fondo.

### Combinaciones de marca y su contraste

<!-- [GEN] contraste calculado desde tokens.json (WCAG 2.x) — lo verifica build-skill.js -->

| Fondo | Texto | Contraste | Veredicto |
|-------|-------|-----------|-----------|
| Blanco (`color.blanco`) | Negro (`color.negro`) | 21:1 | ✓ cuerpo |
| Arena (`color.arena`) | Negro (`color.negro`) | 17.1:1 | ✓ cuerpo |
| Arena claro (`color.arena-claro`) | Gris texto (`color.gris-texto`) | 11.4:1 | ✓ cuerpo |
| Arena (`color.arena`) | Gris texto (`color.gris-texto`) | 10.3:1 | ✓ cuerpo |
| Blanco (`color.blanco`) | Verde (`color.verde`) | 6.4:1 | ✓ cuerpo (territorio) |
| Verde (`color.verde`) | Blanco (`color.blanco`) | 6.4:1 | ✓ cuerpo |
| Naranja oscuro (`color.naranja-oscuro`) | Blanco (`color.blanco`) | 5.4:1 | ✓ cuerpo · hover de acciones |
| Blanco (`color.blanco`) | Naranja (`color.naranja`) | 3.9:1 | ✕ cuerpo · ✓ solo título grande |
| Naranja (`color.naranja`) | Blanco (`color.blanco`) | 3.9:1 | ✕ cuerpo · ✓ solo título grande / portada |
| Arena (`color.arena`) | Naranja (`color.naranja`) | 3.2:1 | ✕ cuerpo · ✓ solo título grande en negrita |
| Blanco (`color.blanco`) | Durazno (`color.durazno`) | 2:1 | ✕ texto/ícono SIEMPRE — durazno es solo fondo |
| Blanco (`color.blanco`) | Verde claro (`color.verde-claro`) | 2.4:1 | ✕ texto/ícono SIEMPRE — verde claro es solo fondo |

Cifras **calculadas** con la fórmula WCAG desde los tokens (no copiadas del
Manual); `scripts/build-skill.js` verifica esta tabla en cada build/CI.

**Reglas duras:** naranja↔blanco (3.9:1) y naranja↔arena (3.2:1) **solo** en texto
grande en negrita; nunca cuerpo ni captions. Los tintes al 50 % (durazno, verde
claro) son **superficies**: nunca color de texto ni de ícono; el hover de acciones
sobre fondo claro es `accent.hover` (naranja oscuro). Texto sobre foto: degradado
oscuro hasta lograr ≥ 4.5:1.

## No solo color

Nunca transmitir información, estado o categoría **únicamente** con color: añadir
siempre etiqueta, ícono o forma (aplica a datos, formularios y estados de UI).

En los estados de interfaz esto dejó de ser una recomendación: los cuatro
`state.*` declaran **forma y palabra** en `02_identidad-visual/color.md`, y
`[B11]` en `scripts/build-skill.js` falla si alguno deja de declararlas. El color
de estado vive en el **ícono**, no en la etiqueta: la etiqueta va siempre en
`text.body`, porque `state.attention` (naranja) da 3.9:1 sobre blanco —suficiente
para un componente no textual, insuficiente para texto de cuerpo—.

## Foco y teclado (web/AppSheet)

- **Foco visible** en toda la navegación por teclado (indicador con contraste ≥ 3:1).
- Todo lo accionable con mouse debe serlo con teclado; orden de tabulación lógico.
- Objetivos táctiles cómodos; no depender del *hover* para información esencial.

### El anillo de foco

Cuatro tokens, en `03_tokens/tokens.json` (grupo `focus`):

<!-- [GEN] derivado de tokens.json (focus.ring.*) -->

| Token | Valor | Qué fija |
|-------|-------|----------|
| `focus.ring.color` | #000000 | Color del anillo sobre cualquier superficie que no sea el lienzo oscuro |
| `focus.ring.width` | 2 px | Grosor |
| `focus.ring.offset` | 2 px | Separación entre el elemento y el anillo |
| `focus.ring.style` | solid | Trazo continuo |

**La regla, en una frase:** el anillo es **negro** sobre cualquier superficie que
no sea el lienzo oscuro, y **blanco** sobre el lienzo oscuro. Una banda arena
dentro de una página oscura sigue siendo una superficie clara y lleva el anillo
negro. El color de cada tema vive en `03_tokens/temas/*.json`.

#### Por qué el anillo no es naranja

Es la pregunta obvia, porque el naranja es el acento del sistema y es lo que el
sitio usaba. **La verificación no puede mirar solo el lienzo de la página:** el
anillo aparece sobre cualquier superficie y junto a cualquier relleno. Calculada
la matriz completa, el naranja falla donde más se nota.

<!-- [B10] matriz de foco calculada desde tokens.json — la verifica build-skill.js -->

| Fondo sobre el que aparece el anillo | Anillo **negro** | Anillo **blanco** |
|---|---|---|
| Blanco (lienzo claro) | 21:1 ✓ | 1:1 ✕ |
| Arena (banda o sección) | 17.1:1 ✓ | 1.2:1 ✕ |
| Arena claro (caja) | 18.9:1 ✓ | 1.1:1 ✕ |
| Durazno (caja suave) | 10.4:1 ✓ | 2:1 ✕ |
| Naranja (botón o sección) | 5.3:1 ✓ | 3.9:1 ✓ |
| Naranja oscuro (hover) | 3.9:1 ✓ | 5.4:1 ✓ |
| Verde (sección de territorio) | 3.3:1 ✓ | 6.4:1 ✓ |
| Verde claro (badge) | 8.8:1 ✓ | 2.4:1 ✕ |
| Negro (lienzo oscuro) | 1:1 ✕ | 21:1 ✓ |

El **negro es el único color de la paleta que alcanza ≥ 3:1 contra las ocho
superficies claras y rellenos de marca**. Para comparar, el naranja `#E94513` da
3.94 sobre blanco y 3.21 sobre arena —pasa— pero **1.00 sobre una sección naranja,
1.62 sobre una verde y 1.95 dentro de una caja durazno**: ahí el anillo
sencillamente no existe, y son tres de los lugares donde más se navega con
teclado. Era un defecto real del sitio, no una preferencia estética.

`scripts/build-skill.js` (`[B10]`) recalcula esta matriz en cada build, verifica
que el anillo de cada tema alcance el umbral contra el lienzo de su tema, y falla
si la tabla deja de coincidir con el cálculo.

#### Implementación

Se usa `outline`, **no `box-shadow`**: en el modo de alto contraste de Windows el
`box-shadow` se descarta y el foco desaparece justo para quien más lo necesita. El
`offset` tampoco es decorativo: sin él, el anillo se pega al relleno del botón y
se pierde el límite entre uno y otro.

El anillo **no lleva transición**, así que no se le añade una media query de
`prefers-reduced-motion`: no habría nada que reducir. (El sitio sí tiene una regla
global de `prefers-reduced-motion`, por las animaciones de hero e imágenes.)

Ver el bloque 11 de `04_componentes/web/squarespace/fucai-custom.css`, que toma
los cuatro valores de las variables generadas desde los tokens.

## Lectores de pantalla y ARIA (web/AppSheet)

- Texto **alternativo** descriptivo en imágenes informativas; decorativas con alt
  vacío. Pies de foto con contexto (ver `02_identidad-visual/fotografia.md`).
- Estructura semántica: encabezados jerárquicos (un H1 por página), listas y
  regiones; el orden visual coincide con el orden del DOM.
- Formularios con etiquetas asociadas y mensajes de error programáticamente
  vinculados (texto, no solo color). Microcopy en `05_contenido-lenguaje/microcopy.md`.

> [Pendiente: catálogo de patrones ARIA por componente (menús, diálogos, tabs,
> tablas) y criterios de prueba con lectores de pantalla. El skill fija contraste
> y "no solo color"; el detalle ARIA debe definirse para la implementación web/AppSheet.]

## Documentos accesibles (Word/PDF)

- Estilos de encabezado reales (no texto agrandado), idioma del documento,
  tablas con fila de encabezado y texto alternativo en imágenes.
- PDF con fuentes incrustadas y estructura etiquetada cuando sea posible.

## Movimiento

Honrar `prefers-reduced-motion`: reducir o eliminar animaciones cuando el sistema
lo pida (ver `02_identidad-visual/movimiento.md`).
