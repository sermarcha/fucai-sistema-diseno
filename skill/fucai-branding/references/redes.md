# FUCAI — Redes sociales

Las medidas mandan desde los tokens `social.*`. **Nunca escribas un tamaño de memoria ni lo copies de un blog:** las medidas de plataforma caducan, y la verificación `[B12]` del sistema de diseño falla si una pierde su fuente. Detalle completo: `04_componentes/social/formatos.md` y `plantillas.md`.

## Cuatro lienzos, nombrados por geometría y no por red

Un 4:5 sirve igual en Instagram y en Facebook. Nombrarlos por red ataría la marca a una plataforma, y el sitio de FUCAI está migrando de Squarespace a Shopify.

| Lienzo | Medida | Para qué | Estado |
|--------|--------|----------|--------|
| `social.formato.vertical` | 1440 × 1800 (4:5) | **Default**: carrusel, post, relato, dato héroe | Verificado 2026-12-03 (guía de anuncios de Meta) |
| `social.formato.cuadrado` | 1440 × 1440 (1:1) | Excepción: cuadrícula de perfil | `[POR CONFIRMAR]` |
| `social.formato.completo` | 1080 × 1920 (9:16) | Historias, reels, video corto, estado de WhatsApp | `[POR CONFIRMAR]` |
| `social.formato.enlace` | 1200 × 630 (1,91:1) | Imagen al compartir enlace (`og:image`) | Verificado 2026-12-03 (docs de Meta) |

**Zonas seguras** (fracción del alto que tapa la interfaz; ahí no va texto, logo ni rostro): `completo` 14 % arriba y 20 % abajo `[POR CONFIRMAR]`; `enlace` 5 % y 5 % `[POR CONFIRMAR]`; `vertical` y `cuadrado`, ninguna.

**Recorte que se olvida siempre:** en la cuadrícula del perfil de Instagram, una pieza vertical se ve recortada a 1:1. El elemento focal va dentro del cuadrado central.

**Marca en pantalla pequeña** (fracciones del lienzo, las tres `[POR CONFIRMAR]`): logo ≥ 10 % del ancho · texto sobre imagen ≥ 3 % del ancho · margen 5 % del lado corto. En el lienzo vertical: logo ≥ 144 px, texto ≥ 43 px, margen 72 px. El área de protección del logo sigue siendo la altura de la «F» y manda cuando es mayor.

## Seis plantillas, por función

1. **Dato héroe** — una cifra grande en naranja sobre blanco/arena, más una línea que diga de qué es y dónde. Una cifra sin contexto es un adorno, no un dato. Dos cifras son dos piezas.
2. **Voz de la comunidad** — la cita manda; debajo, nombre, pueblo y lugar. Foto de quien habla **solo con autorización escrita para ese uso**. La cita se edita para que se lea, nunca para que diga otra cosa.
3. **Relato de territorio** — foto real a sangre, degradado oscuro, ≤ 2 líneas blancas, logo blanco. Casi siempre carrusel. Ilustración de autor si el relato es íntimo, de niñez o de memoria.
4. **Pilar de marca** — fondo naranja (o verde si el pilar se enuncia desde territorio), logo blanco centrado, un pilar en cursiva, slogan de firma. Uno por pieza. Es la pieza más intensa: máximo dos por carrusel.
5. **Convocatoria** — qué, cuándo, dónde, con fecha completa y lugar con nombre propio. La información crítica va **también en el texto** de la publicación, no solo en la imagen.
6. **Tienda FUCAI** — el producto protagonista, luz natural, fondo neutro. **Se da a conocer a las artesanas por lo bello y bien hecho de su trabajo, no por sus carencias.** Nada de «ayúdalas comprando».

**Quedaron fuera a propósito:** «titular suelto» (es pilar sin pilar; FUCAI no publica afirmaciones sin ancla de posicionamiento) y «noticia» (se reparte entre convocatoria y relato; la coyuntura breve se publica como texto, no como pieza gráfica).

## Reglas transversales

Un elemento focal por pieza · proporción 60-25-10-5 medida sobre la pieza (o sobre el carrusel completo) · verde solo territorio · Space Grotesk solo titulares, Carlito cuerpo · **nunca tapar un rostro** con texto, logo o degradado · texto sobre foto solo con degradado y contraste ≥ 4.5:1 · el logo es logo, nunca textura ni trazo decorativo.

Carrusel: reglas completas en `canva.md` y `04_componentes/social/carrusel.md`.

## Accesibilidad (parte de la anatomía, no un añadido)

- **Texto alternativo obligatorio**, con voz FUCAI, describiendo lo que importa: «Mujeres Wayúu tejiendo durante la Escuela de Gobernanza, La Guajira», no «foto de personas». Si la imagen lleva texto, el alternativo lo incluye.
- **Hashtags con mayúscula inicial por palabra** (`#CaminosDeIdentidad`): los lectores de pantalla leen las palabras separadas.
- Subtítulos en todo video · nunca solo color para un dato · la información crítica también en el texto de la publicación.

## Voz en redes

Manda `voice-tone.md`. Propio del medio: primer párrafo autosuficiente (el feed corta a las dos o tres líneas); **un** llamado a la acción por pieza, con verbo; emoji con mesura y nunca dentro de un pilar ni del slogan. Léxico ético innegociable, también al responder comentarios.

## WhatsApp

Es canal de **conversación**, no de publicación, y probablemente el de más uso diario real.

- **Nombres de grupo:** `FUCAI · Proyecto/aliado · Territorio/tema`. FUCAI va primero para que todos los grupos queden juntos en la lista de chats. Sin emoji en el nombre. Pueblos con su grafía propia.
- **Imagen de grupo:** la «F» naranja sobre blanco, no el logo completo — en un círculo pequeño el nombre no se lee. **Nunca** una foto de comunidad.
- **Protección de datos:** un número de teléfono es un dato personal; se pide permiso antes de añadir a alguien a un grupo. No se difunden fotos de niñez en grupos amplios aunque haya autorización para una pieza concreta. Al cerrar un proyecto, el grupo se cierra.

Detalle: `04_componentes/social/canales/whatsapp.md`.

## Antes de publicar

Toda pieza con personas pasa primero por el **chequeo de selección** de `photography.md` (seis preguntas; si una sola se responde que no, no se publica) y por la verificación de que **existe autorización escrita para ese uso**.

Flujo de aprobación: `[POR CONFIRMAR]`, propuesta en `04_componentes/social/plantillas.md`. La regla que ya se puede dar por buena: **toda pieza pedida por un tercero pasa por comunicaciones**, porque sale con la marca de FUCAI igual.
