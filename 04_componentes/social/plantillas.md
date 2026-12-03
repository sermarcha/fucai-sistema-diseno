# Plantillas de redes por función — FUCAI

> Qué piezas existen, para qué sirve cada una y qué la justifica. Las medidas
> mandan desde `formatos.md` (tokens `social.*`); la voz, desde
> `05_contenido-lenguaje/`. Estado: **borrador**.

## El juego se define por función, no por red

Una plantilla no es «un post de Instagram»: es **un trabajo que la pieza hace**.
La misma plantilla de *dato héroe* vale en el feed, en una historia y en una
lámina de carrusel, cambiando de lienzo pero no de anatomía. Nombrarlas por red
obligaría a mantener cinco juegos casi iguales y a rehacerlos cada vez que FUCAI
abre o cierra una cuenta.

## Seis plantillas, y dos que se quedaron fuera

La regla del sistema es que **ningún elemento entra sin un consumidor real**. Se
aplicó igual aquí: de las ocho plantillas propuestas, seis tienen quien las use y
dos se solapaban con otra que ya existía.

| Plantilla | Qué trabajo hace | Quién la consume hoy |
|-----------|------------------|----------------------|
| **Dato héroe** | Afirmar un resultado con una cifra | `heroNumber()` en `scripts/generators/fucai_docx.js`; lámina obligatoria de respiro en `carrusel.md`; estructura A del Manual |
| **Voz de la comunidad** | Dar la palabra, con nombre y pueblo | `voiceQuote()` en `fucai_docx.js`; lámina de cita de `carrusel.md`; índice de voces de `documento/libro-y-cartilla.md` |
| **Relato de territorio** | Contar lo que pasó, desde adentro | `05_contenido-lenguaje/historia-de-impacto.md`; carrusel testimonial de seis láminas validado en la campaña de 35 años; estructura B del Manual |
| **Pilar de marca** | Decir quiénes somos, sin pedir nada | Los cuatro pilares de `01_fundamentos/voz-y-tono.md`; estructura C del Manual |
| **Convocatoria** | Pedir una acción con fecha y lugar | Rol declarado de Facebook en `canales/facebook.md`: «convocatoria local» |
| **Tienda FUCAI** | Dar a conocer el trabajo de las artesanas | `skill/fucai-branding/references/subbrands.md`; tema `03_tokens/temas/tienda-fucai.json` |

**Fuera, y por qué.** No es recorte por recortar: una plantilla de más es una
decisión que alguien tomará mal dentro de seis meses.

- **Titular suelto** — es *Pilar de marca* sin el pilar. FUCAI no publica
  afirmaciones sin ancla de posicionamiento: la regla de la casa es que lo que
  aparece carga marca. Si hace falta un titular, lleva pilar.
- **Noticia** — se repartía entre *Convocatoria* (si pide algo) y *Relato* (si
  cuenta algo). La coyuntura breve, que es el caso restante, se publica como
  **texto**, no como pieza gráfica: convertir una reacción en diseño la vuelve
  lenta y le da un peso institucional que no tiene.

---

## 1 · Dato héroe

**Anatomía.** Fondo blanco o arena. Una sola cifra grande en Space Grotesk Bold,
en `brand.primary`. Debajo, una línea de contexto en Carlito que dice **de qué es
la cifra y dónde**. Logo pequeño en su esquina; barra inferior con la URL.

**La regla que más se incumple:** una cifra sin contexto no es un dato, es un
adorno. «8» no dice nada; «8 comunidades del Amazonas fortalecieron su chagra en
2026» sí. La cifra va en número y el contexto en palabras (`voice-tone.md`).

- **Variantes:** lienzo `vertical` (default), `cuadrado`, o lámina de carrusel.
- **Cuándo no:** si hay dos cifras, son dos piezas. Nunca un tablero de cifras.
- **Verde:** solo si el dato es de territorio o ambiente.

## 2 · Voz de la comunidad

**Anatomía.** La cita manda y ocupa el centro. Texto en Carlito, tamaño grande,
entre comillas angulares. Debajo, **nombre, pueblo y lugar** —con la grafía que
usa la propia persona—. Foto de quien habla **solo si hay autorización escrita**
para ese uso; si no la hay, fondo arena y sin foto.

**Regla ética, no estética:** la cita se edita para que se lea, **nunca para que
diga otra cosa**. Si hubo que recortar, el recorte no cambia el sentido. Es la
misma regla de la nota editorial de `documento/libro-y-cartilla.md`.

- **Anónima:** si la persona pidió no aparecer, va la voz sin nombre y se dice
  que se omite por decisión suya — no se inventa un nombre ni se deja en blanco.
- **Cuándo no:** para frases del equipo o de dirección. Eso es *Pilar de marca*.

## 3 · Relato de territorio

**Anatomía.** Fotografía real a sangre, degradado oscuro de abajo arriba, dos
líneas de texto blanco como máximo, logo blanco arriba a la izquierda.

- **Casi siempre es carrusel**, no pieza suelta: el arco completo está en
  `carrusel.md`, y la variante testimonial de seis láminas en `02_identidad-visual/fotografia.md`.
- **Ilustración de autor** en lugar de foto cuando el relato es íntimo, de niñez
  o de memoria: es vía de primera clase, no un sustituto (`fotografia.md`).
- **Nunca** texto ni logo sobre un rostro.

## 4 · Pilar de marca

**Anatomía.** Fondo `brand.primary` a sangre —o `brand.territory` si el pilar se
enuncia desde territorio—. Logo blanco centrado. Un pilar en cursiva, tres líneas
como máximo. Slogan como firma discreta.

- **Uno por pieza.** Cuatro pilares no caben en un cuadrado.
- **Es la pieza más intensa del sistema:** por eso el carrusel admite como mucho
  dos láminas así, gancho y cierre (`carrusel.md`).
- **Cuándo no:** para pedir algo. Un pilar que pide deja de ser un pilar.

## 5 · Convocatoria

**Anatomía.** Un foco: **qué, cuándo, dónde**. Fondo claro, titular en Space
Grotesk, los datos en Carlito con jerarquía clara. Llamado explícito al final.

- **La fecha se escribe completa**, con mes en palabra, y el lugar con su nombre
  propio. Una convocatoria que exige adivinar el año ya falló.
- **Accesibilidad:** la información crítica **nunca** solo en la imagen. Fecha,
  lugar e inscripción van también en el texto de la publicación, porque quien usa
  lector de pantalla no ve la pieza.
- **Cuándo no:** para eventos ya ocurridos. Eso es *Relato*.

## 6 · Tienda FUCAI

**Anatomía.** El producto es el protagonista, fotografiado con luz natural sobre
fondo neutro. Nombre de la pieza, territorio y, cuando hay autorización, **el
nombre de la artesana**.

**Principio de comunicación, y es una regla dura:** se da a conocer a las
artesanas **por lo bello y bien hecho de su trabajo, no por sus carencias**. Nada
de «ayúdalas comprando». Se compra porque la pieza es buena.

- Usa la paleta FUCAI: el tema `tienda-fucai` no tiene subpaleta propia, por
  decisión del dueño de marca (2026-06). Ver la nota de contradicción abajo.
- Las etiquetas físicas del producto son de la **Entrega D** (Fase 4).

---

## Accesibilidad de cada pieza

No es un añadido: es parte de la anatomía.

- **Texto alternativo obligatorio** en toda publicación con imagen. Se escribe
  con voz FUCAI y describe **lo que importa**, no lo que sobra: «Mujeres Wayúu
  tejiendo durante la Escuela de Gobernanza, La Guajira», no «foto de personas».
  Si la imagen lleva texto, el alternativo lo incluye.
- **Hashtags en mayúscula inicial por palabra** (`#CaminosDeIdentidad`, no
  `#caminosdeidentidad`): los lectores de pantalla leen las palabras separadas.
- **Nunca solo color** para transmitir un dato: añade forma o palabra.
- **Subtítulos en todo video**, sin excepción.
- **Contraste ≥ 4.5:1** del texto sobre foto, con degradado (`06_accesibilidad/`).
- **La información crítica va también en el texto** de la publicación, no solo
  quemada en la imagen.

## Voz en redes

Manda `01_fundamentos/voz-y-tono.md` y el léxico ético de
`05_contenido-lenguaje/lexico-institucional.md`. Lo propio del medio, y solo eso:

- **Longitud:** primer párrafo autosuficiente — en el feed se corta a las dos o
  tres líneas. Lo esencial va antes del corte.
- **Llamados a la acción:** uno por pieza, explícito y con verbo. «Lee el relato
  completo en el enlace de la bio», no «más información».
- **Apertura:** «Esto pasó en [territorio] y queremos contártelo…» (`voice-tone.md`).
- **Nunca** en redes, como en ningún sitio: *beneficiarios, intervenir, ayudar,
  víctimas, poblaciones vulnerables, salvar*.
- **Emoji:** con mesura y nunca sustituyendo una palabra necesaria. Jamás en
  medio de un pilar ni del slogan.

## Flujo de aprobación

> [POR CONFIRMAR: quién revisa qué antes de publicar. Propuesta de arranque, a
> ratificar por dirección y comunicaciones:
>
> | Tipo de pieza | Quién revisa |
> |---|---|
> | Dato héroe con cifra de impacto | Quien es dueño del dato + comunicaciones |
> | Voz de la comunidad · Relato · cualquier pieza con rostro | Comunicaciones + **verificación de la autorización escrita** |
> | Pilar de marca · posicionamiento | Dirección |
> | Convocatoria | Quien convoca + comunicaciones |
> | Tienda FUCAI | Coordinación de Tienda + comunicaciones |
> | Pieza pedida por un tercero (aliado, financiador) | **Siempre** comunicaciones, sin excepción |
>
> La última fila es la que importa: una pieza que FUCAI no redactó sale con la
> marca de FUCAI igual.]

## Canva: el repositorio guarda la especificación, Canva guarda la plantilla

Brand kit `kAGulOuplLw`. Aquí vive **qué tiene que tener** cada plantilla; el
archivo editable vive en Canva. Esta tabla es el puente, y hay que llenarla a mano
cuando las plantillas se creen o se ajusten.

| Plantilla de Canva | Ficha que la especifica | Lienzo |
|--------------------|-------------------------|--------|
| _por crear_ | Dato héroe (§1) | `social.formato.vertical` |
| _por crear_ | Voz de la comunidad (§2) | `social.formato.vertical` |
| _por crear_ | Relato de territorio (§3) | `social.formato.vertical` |
| _por crear_ | Pilar de marca (§4) | `social.formato.vertical` |
| _por crear_ | Convocatoria (§5) | `social.formato.vertical` |
| _por crear_ | Tienda FUCAI (§6) | `social.formato.cuadrado` |
| _por crear_ | Historia / reel (adaptación de §1–§4) | `social.formato.completo` |
| _por crear_ | Imagen al compartir enlace | `social.formato.enlace` |

> [Pendiente: enlazar cada plantilla de Canva cuando exista. Mientras la columna
> diga «por crear», la especificación está pero la plantilla no.]

## Una contradicción del repositorio, sin resolver

`skill/fucai-branding/references/subbrands.md` dice que Tienda FUCAI usa «una
subpaleta extendida (terracota, ocre, verde Amazonas, arena claro)».
`03_tokens/taxonomia.md` y `DESIGN.md` dicen lo contrario: esa subpaleta **se
descartó** por decisión del dueño de marca en 2026-06, y Tienda usa la paleta
FUCAI. Mandan los tokens y la taxonomía; el skill quedó desactualizado.

Registrado en `07_gobernanza/analisis-de-vacios.md`. No se corrige aquí porque
tocar una regla de submarca es decisión del Guardián de marca, no de esta ficha.
