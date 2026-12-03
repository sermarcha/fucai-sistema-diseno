# Forma y profundidad — FUCAI

> Radios de borde y elevación. **Acotado a web/AppSheet** (los documentos y la
> impresión son planos, sin sombras). Ligero por diseño: FUCAI es minimalista y
> sofisticada, con poca o nula profundidad.

## Forma (radios de borde)

Esquinas levemente redondeadas, nunca pastilla completa ni cuadrado duro. El radio
de marca (4 px) viene del Manual (§6.4) y aplica a botones y tarjetas.

El grupo tiene **dos capas**. Los **primitivos por talla** son los únicos que
llevan un número. Los **nombres por uso** son alias que apuntan a una talla:
cuando se escribe una hoja de estilos o una ficha se usa el nombre por uso, no la
talla, porque la talla puede cambiar algún día y el uso no. Patrón de nombre
tomado de Astryx 0.7.17 (MIT).

<!-- [GEN] derivado de tokens.json (radius.*) -->

| Token | Capa | Valor | Uso |
|-------|------|-------|-----|
| `radius.none` | primitivo | 0 px | Sin redondeo |
| `radius.sm` | primitivo | 4 px | **Radio de marca** (Manual §6.4) |
| `radius.md` | primitivo | 8 px | Contenedores grandes (opcional) |
| `radius.element` | alias → `radius.sm` | 4 px | Botones, campos de formulario, badges |
| `radius.container` | alias → `radius.sm` | 4 px | Tarjetas, cajas de llamada, bandas |

**Los alias no cambian ningún valor visible**: `element` y `container` resuelven
hoy al mismo 4 px de siempre. Lo garantiza `npm run tokens:compat`, que compara
cada clave contra la instantánea de la versión publicada.

### Lo que FUCAI deliberadamente NO tiene

Astryx define además `full` (9999 px, pastilla), `page` (28 px) e `inner` (4 px,
radio de un elemento anidado dentro de un contenedor). Ninguno entra, y conviene
dejar escrito por qué para que nadie los añada «por completitud»:

| Radio de Astryx | Por qué no está |
|-----------------|-----------------|
| `full` (pastilla) | La marca **evita la pastilla completa**. Añadirlo sería invitar a usarlo |
| `page` | Ningún consumidor: en Squarespace el lienzo de página no lo controla FUCAI |
| `inner` | Solo tiene sentido si un contenedor y lo que lleva dentro usan radios distintos. Aquí los dos son 4 px, así que no hay nada que anidar |

Si mañana aparece un componente que los necesite —un badge en píldora, un avatar
circular— entran con su consumidor nombrado, no antes.

## Profundidad (elevación)

**Mínima.** La jerarquía se logra con espacio en blanco y color de acento, no con
sombras (`01_fundamentos/principios-de-diseno.md`). El **default es SIN sombra**;
solo si es imprescindible (p. ej. menú flotante en AppSheet) se usa una única
elevación sutil, en gris de soporte, **nunca de color**.

<!-- [GEN] derivado de tokens.json (elevation.*) -->

| Token | Sombra (color · offset Y · blur) | Uso |
|-------|----------------------------------|-----|
| (sin token) | ninguna | Default — superficies planas |
| `elevation.sm` | `color.gris-linea` (#CCCCCC) · 1 px · 3 px | Única elevación permitida (flotantes) |
