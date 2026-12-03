# Taxonomía de tokens — Sistema de Diseño FUCAI

`tokens.json` es la **fuente única de verdad**. Este documento explica cómo se
nombran los tokens, cómo funcionan los alias (referencias) y por qué el alcance
por plataforma es parte de la marca, no un detalle de implementación.

## Formato

[W3C Design Tokens](https://www.designtokens.org/). Cada token es un objeto con:

- `$value` — el valor, o una **referencia** a otro token entre llaves: `{color.naranja}`.
- `$type` — el tipo (`color`, `dimension`, `fontFamily`, `fontWeight`, `number`).
  Puede declararse a nivel de grupo y heredarse.
- `$description` — opcional, explica el uso y las reglas duras.

Los grupos (objetos anidados) forman la ruta del token. El nombre de referencia
es la ruta de claves separada por puntos: el token `docx` dentro del grupo
`surface > page` se referencia como `{surface.page.docx}`.

## Los tres niveles

```
NIVEL 1 — PRIMITIVOS      color.naranja = "#E94513"        (valor crudo)
   ▲ referenciado por
NIVEL 2 — SEMÁNTICOS      brand.primary = "{color.naranja}" (significado + scope)
   ▲ referenciado por
NIVEL 3 — DE COMPONENTE   appsheet.primary = "{brand.primary}" (mapeo a plataforma)
```

1. **Primitivos** (`color.*`): los únicos valores hex literales del sistema. Una
   sola lista; cambiar un primitivo se propaga a todo lo que lo referencia.
2. **Semánticos** (`surface.*`, `brand.*`, `accent.*`, `text.*`): dan significado
   y **codifican las reglas duras**. Nunca contienen un hex; siempre referencian
   un primitivo.
3. **De componente** (`docx.*`, `pptx.*`, `appsheet.*`): el contrato final que
   consume cada generador. Referencian semánticos (o, excepcionalmente, otro
   token de componente), nunca un primitivo directo ni un hex.

Las **rampas de visualización de datos** viven en `dataviz.ramp.*` (naranja, verde
y neutral, 7 pasos cada una, índice 1→7 de oscuro a claro). Son de nivel componente:
cada paso referencia un primitivo de `color.*`. La rampa verde es **exclusiva de
territorio/naturaleza**. Las consumen los generadores vía `lib/tokens` (`RAMP_ORANGE`,
`RAMP_GREEN`, `RAMP_NEUTRAL`).

**Regla de cadena:** componente → semántico → primitivo. No se salta hacia
arriba (un componente no apunta a un primitivo) ni se baja un hex a un semántico.

## Nomenclatura

- Grupos y tokens en `camelCase` o palabras en minúscula; los primitivos de
  color admiten guion para tintes y soportes: `arena-claro`, `naranja-oscuro`,
  `gris-texto`.
- Estructura jerárquica `categoria > [subcategoria] > variante`:
  `surface.page.docx`, `font.size.h1`, `space.xl`.
- Escala de espaciado por talla: `xs sm md lg xl 2xl 3xl` (base 8 pt en
  impresión, base 4 px en pantalla bajo `space.web.*`).
- Escala tipográfica por rol: `coverTitle h1 h2 h3 body caption footer` en
  impresión; `display h1…h6 body caption footer` en pantalla bajo `font.size.web.*`.
- **Nombres por uso frente a nombres por talla.** Donde existen los dos, la talla
  es el primitivo (`radius.sm`) y el uso es un alias (`radius.element`). En una
  ficha o una hoja de estilos se escribe el **uso**: la talla puede cambiar algún
  día, el uso no.

## Alias (referencias)

Un alias es un `$value` que apunta a otro token: `"{color.naranja}"`. Resolverlo
es seguir la cadena hasta el primitivo. Beneficio: un solo punto de cambio. Si
mañana el naranja institucional cambia, se edita `color.naranja` y se
re-propaga a `brand.primary`, `surface.title.pptx`, `docx.h1.color`, etc.

## Regla de scope por plataforma (clave)

El **sufijo de plataforma** de un token semántico de superficie no es decorativo:
es una **regla dura de marca** sobre dónde es legítimo un color de fondo.

| Token | Plataforma | Regla que codifica |
|-------|-----------|--------------------|
| `surface.page.docx` → blanco | Word/Docs | Fondo de página SIEMPRE blanco, portada y contraportada incluidas. |
| `surface.warmth.docx` → arena | Word/Docs | La calidez va en bandas/secciones, NUNCA en el fondo. |
| `surface.title.pptx` → naranja | Presentaciones | Naranja de fondo SOLO en portadas/secciones/cierres de pptx. |
| `surface.section.pptx` → arena | Presentaciones | Banda arena para barras de sección y footers. |
| `surface.page.web` → blanco | Web | Lienzo base blanco por default. |

Por eso no existe un genérico `surface.title` sin plataforma: poner naranja a
sangre es correcto en una portada de PowerPoint y prohibido en Word. El scope
hace que esa diferencia sea explícita y verificable, no un criterio humano.

### Dónde va el segmento de plataforma

Cuando el sistema ganó escalas de pantalla hubo que decidir si se escribe
`font.size.web.h1` o `web.font.size.h1`. La regla, en una línea: **el segmento de
plataforma va inmediatamente antes de lo que ramifica.**

| Caso | Forma | Ejemplo |
|------|-------|---------|
| La plataforma acota **una hoja** | sufijo | `surface.page.web` |
| La plataforma acota **una subescala entera** | infijo, antes de los roles | `font.size.web.h1`, `space.web.md` |
| Contrato de **nivel 3** | espacio de nombres de primer nivel | `docx.*`, `pptx.*`, `appsheet.*`, `email.*` |
| El grupo **solo existe en pantalla** | sin segmento; el alcance va en `$description` | `radius.*`, `elevation.*`, `motion.*`, `focus.*`, `layout.breakpoint.*` |

Por qué no `web.font.size.h1`: duplicaría la taxonomía de `font` y de `space`
bajo cada plataforma y abriría un espacio de nombres de primer nivel que está
reservado a los contratos de nivel 3. Además es imposible en el formato:
`font.size.h1` ya tiene `$value`, y en W3C un token no puede ser también un grupo,
así que `font.size.h1.web` no existe como opción.

**La lista de grupos de primer nivel es CERRADA**, y `[B6]` en
`scripts/build-skill.js` falla si aparece uno nuevo sin pasar por aquí:

```
color · surface · brand · accent · text · font · space · layout
dataviz · radius · elevation · motion · focus
docx · pptx · appsheet · email        (nivel 3)
```

**Consecuencia verificable:** lo que vive bajo `.web` se mide en px o rem, y lo
que no, en pt. No es una convención de buena fe — `1 pt = 1,333 px`, así que
escribir `space.lg` (16 pt) en una hoja de estilos deja el espaciado un 33 %
corto. `[B6]` comprueba la unidad de cada hoja de `font.size`, `space` y
`layout.breakpoint`, y `[B9]` comprueba que los generadores de impresión no
consuman ningún grupo de pantalla.

## Extensión del tipo `dimension` (pt, cm, in)

El borrador W3C define `dimension` con unidades `px`/`rem` (contexto pantalla).
FUCAI produce sobre todo documentos de oficina e impresión, así que **extendemos**
el tipo a `pt` (tipografía y espaciado), `cm` y `in` (márgenes). El valor sigue
siendo un objeto `{ "value": <número>, "unit": "pt" | "cm" | "in" }`, legible por
máquina. Los generadores convierten a la unidad nativa de cada plataforma (p. ej.
docx-js usa veinteavos de punto: pt × 20).

## Valores derivados (no se guardan dos veces)

Un valor que se puede **calcular** no se almacena. La escala tipográfica de
pantalla es el caso: `tokens.json` guarda solo `font.scale.base`,
`font.scale.ratio` y el mapa rol → paso, y los tamaños los derivan
`scripts/lib/tokens.js` y su espejo `scripts/lib/tokens.py`, que los publican
como `font.size.web.*`. Así no hay dos copias de un mismo número que puedan
desincronizarse.

El precio de derivar es que **la regla de cálculo tiene que estar escrita y
verificada**: la de redondeo vive en el `$description` de `font.scale` y en
`02_identidad-visual/tipografia.md`, y `scripts/check-parity.py` compara en CI lo
que resuelve el cargador de Node contra lo que resuelve el de Python, clave por
clave. Sin esa comparación, un `round()` de Python (que redondea al par) y un
`Math.round()` de JavaScript (que redondea hacia arriba) producirían tamaños
distintos según quién genere la pieza.

Los valores derivados **sí se materializan en `dist/`** (`tokens.flat.json`,
`tokens.css`) y en las tablas `[GEN]` de la documentación, que son la copia
legible y la verifica el build.

## Otros tipos usados

Además de `color`, `dimension`, `fontFamily`, `fontWeight` y `number`, el sistema
usa `duration` y `cubicBezier` (grupo `motion`), `shadow` (grupo `elevation`) y
`strokeStyle` (`focus.ring.style`). Todos son tipos del borrador W3C; la única
extensión propia de FUCAI sigue siendo la de unidades `pt`/`cm`/`in` en
`dimension`, explicada arriba.

## Temas (`temas/*.json`)

Cada tema es una **paleta resuelta** con **exactamente las mismas claves**; solo
cambian los valores. Permite reusar un mismo componente con distinta piel.

- `claro.json` — tema por defecto; coincide con la paleta institucional base.
- `oscuro.json` — modo oscuro: fondo negro, texto arena (Manual v1.1).
- `tienda-fucai.json` — submarca comercial. Por decisión del dueño de marca
  (FUCAI, 2026-06) usa la **misma paleta que FUCAI**; no tiene subpaleta propia.
- `cobranding-naane.json` — proyecto CC217 (AICS/OIKOS): hereda la paleta FUCAI;
  la diferencia es el *lockup* de financiador y los logos (skill `naane-branding`),
  no el color.

> Nota: la submarca Tienda usa la paleta FUCAI por decisión del dueño de marca
> (FUCAI, 2026-06); se descartaron los valores provisionales de terracota y ocre.

## Reglas innegociables de la taxonomía

1. Ningún hex literal fuera de `color.*` en `tokens.json`.
2. Los semánticos solo referencian primitivos; los de componente solo referencian
   semánticos.
3. Todos los temas comparten el mismo conjunto de claves.
4. Cambiar un primitivo o una regla de scope es un cambio revisado por el
   Guardián de marca (ver `CONTRIBUTING.md`).
5. **Ningún token se renombra ni se borra.** Si un nombre nuevo reemplaza a uno
   viejo, el viejo queda como alias (`{ref}`) marcado como deprecado en su
   `$description`. Añadir es MINOR; cambiar o quitar, MAJOR.
6. **Ningún token sin consumidor** (ver arriba).
7. **Cada regla nueva trae su verificación.** Una regla que solo vive en prosa no
   cuenta como hecha.

Las siete tienen hoy una comprobación que las hace fallar en CI:

| Regla | Quién la verifica |
|-------|-------------------|
| Ningún hex fuera de `color.*`; cada nivel referencia al que le toca | `[B7]` en `build-skill.js` |
| Todos los temas comparten claves; sus valores son primitivos; `claro` = base | `[B3]` |
| Scope por plataforma y unidades (px/rem frente a pt); lista cerrada de grupos | `[B6]` |
| Los generadores de impresión no consumen grupos de pantalla | `[B9]` |
| Ningún token se renombra, se borra ni cambia de valor | `scripts/check-compat.js` |
| Los dos cargadores (JS y Python) resuelven lo mismo | `scripts/check-parity.py` |
| Las tablas de la documentación coinciden con los tokens | `[GEN]`, `[B2]`, `[B8]`, `[B10]` |
| El CSS de Squarespace no deriva de los tokens | `[B4]` |

## Ningún token sin consumidor

Un token que nadie usa no es una extensión: es ruido que alguien acabará usando
mal. **Todo token nuevo nombra en su `$description` al menos un consumidor real**
—una ficha, el CSS de Squarespace, un generador, el specimen—. Si no lo tiene, no
entra, por muy estándar que sea en otros sistemas.

Esa regla es la que dejó fuera a `radius.full`, `radius.page`, `radius.inner`, al
segundo y tercer nivel de elevación y a cuatro de los cinco breakpoints de
Astryx. Los motivos están escritos en `02_identidad-visual/forma-y-profundidad.md`
y `espaciado-y-layout.md`, para que no vuelvan a proponerse «por completitud».

**Tokens reservados** (definidos antes de esta regla, válidos y parte del
contrato, aún sin referenciar en documentos ni generadores):
`accent.territorySoft`, `text.footer`, `docx.tableHeader.text`,
`pptx.titleSlide.text`, `appsheet.accent`.
