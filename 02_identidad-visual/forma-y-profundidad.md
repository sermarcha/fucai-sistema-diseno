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
solo si es imprescindible se usa una única elevación sutil, en gris de soporte,
**nunca de color**.

<!-- [GEN] derivado de tokens.json (elevation.*) -->

| Token | Sombra (color · offset Y · blur) | Uso |
|-------|----------------------------------|-----|
| (sin token) | ninguna | Default — superficies planas |
| `elevation.sm` | `color.gris-linea` (#CCCCCC) · 1 px · 3 px | Única elevación permitida (flotantes) |

### Cuántos niveles necesita FUCAI: uno

Astryx define seis sombras (`low`, `med`, `high` y cuatro internas de estado).
Antes de copiar esa escala conviene preguntarse qué componente usaría cada nivel.
Se revisó todo el repositorio y la respuesta es corta:

| Dónde podría haber profundidad | Qué usa hoy | ¿Necesita un nivel propio? |
|--------------------------------|-------------|----------------------------|
| Tarjeta (`web/card.md`) | Sin sombra por defecto; `elevation.sm` solo si es imprescindible | No |
| Botón primario en hover (`fucai-custom.css`, bloque 3) | Una sombra **naranja** (ver más abajo) | No: el problema es el color, no el nivel |
| Menú flotante de AppSheet | Lo dibuja AppSheet; FUCAI no controla su sombra | No |
| Banda, cita, caja suave | Fondo de color, sin sombra | No |
| Diálogo, panel sobrepuesto | **No existen** en el sistema | No |

Ningún componente pide un segundo nivel, y la marca dice que agrupa con espacio
en blanco, no con cajas: **un segundo nivel sin consumidor sería una invitación a
usarlo**. Por eso `elevation` sigue teniendo un solo token, y por eso tampoco
entran las sombras internas de estado.

Las **sombras internas de estado** de Astryx (`inset-hover`, `inset-selected`,
`inset-success/warning/error`) quedan además bloqueadas por una razón previa: se
atan a los colores de estado, y **FUCAI no tiene tokens `state.*`**. Definir
éxito, error y alerta exige una decisión de marca —la paleta excluye el rojo y el
azul genéricos— que sigue abierta en `07_gobernanza/analisis-de-vacios.md` §3. No
se inventan aquí.

Vale la pena dejar escrita de paso la frontera que Astryx difumina: **una sombra
interna de «seleccionado» no es un anillo de foco.** El foco lo pone el navegador
cuando se navega con teclado y es una exigencia de accesibilidad
(`06_accesibilidad/estandar-accesibilidad.md`); «seleccionado» es un estado del
dato, persiste sin teclado y debe comunicarse además con texto o ícono, nunca
solo con sombra. Si algún día coexisten, el anillo de foco va **por encima** y no
lo sustituye.

### Cómo se expresaría la opacidad (si entrara un segundo nivel)

El borrador W3C define el tipo `shadow` con un campo `color` que admite cualquier
valor de color, incluido un hex de ocho dígitos con alfa. **FUCAI no lo usa así**,
porque rompería la regla 1 de la taxonomía (todo hex vive en `color.*`). El
mecanismo es:

```
"color": "{color.gris-linea}",            ← sigue siendo una referencia
"$extensions": { "fucai": { "alpha": 0.25 } }   ← la opacidad, aparte
```

El emisor de CSS convierte ese par en `rgba()`. Los generadores de impresión no
tienen que traducir nada: **no consumen `elevation.*` en absoluto**.

### Alcance: solo pantalla

`radius.*`, `elevation.*`, `motion.*`, `focus.*` y `layout.breakpoint.*` son
grupos de **pantalla**. Word, PowerPoint y Excel son planos y sus generadores no
leen ninguno de esos grupos. No es una convención de buena fe: `[B9]` en
`scripts/build-skill.js` revisa `fucai_docx.js`, `fucai_pptx.js` y
`fucai_xlsx.py` y falla si alguno los menciona.

> **[POR CONFIRMAR] La sombra naranja del botón.** El bloque 3 de
> `04_componentes/web/squarespace/fucai-custom.css` aplica
> `box-shadow: 0 6px 16px rgba(233, 69, 19, 0.25)` al hover del botón primario:
> es una **sombra de color**, justo lo que esta página prohíbe, y además es el
> naranja de marca escrito a mano en vez de referenciado. `[B4]` no la detecta
> porque solo mira los hex, y `rgba()` se le escapa.
>
> **Recomendación:** quitar la sombra y conservar solo el `translateY(-2px)` y el
> cambio a `accent.hover`, que ya comunican el estado de sobra. Es un cambio
> visible en el sitio, así que es decisión de marca y **no se aplica aquí**.
> Registrado en `07_gobernanza/analisis-de-vacios.md`.
