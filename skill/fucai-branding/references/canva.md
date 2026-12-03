# FUCAI — Canva

Brand kit: **`kAGulOuplLw`** ("FUCAI - Identidad Visual"). Si `Canva:generate-design-structured` falla, usa `Canva:generate-design` con consulta en lenguaje natural.

## Incluir siempre en la consulta de generación
- "Use brand colors: primary orange #E94513, secondary cream #EDE8D3, tertiary green #2D6A4F (green only for nature/territory), white and black; proportion 60-25-10-5."
- "Typography: Space Grotesk Bold for headings (Carlito/Calibri for body)."
- "Include the FUCAI logo; minimalist layout, generous white space, one focal element."
- "Footer: 'Fundación Caminos de Identidad – FUCAI | www.fucaicolombia.org'."
- "Slogan 'Nuestro centro es la periferia' in italics where appropriate."

Fuentes en Canva: sube `SpaceGrotesk-Bold.ttf` (Brand Kit → Tipografía → fuentes subidas); usa **Carlito** si no está Calibri.

## Tres estructuras de redes aprobadas (minimalistas)
- **A — Dato impactante:** fondo blanco/arena; una cifra grande Space Grotesk naranja; caption Calibri corto; logo pequeño; barra naranja con URL.
- **B — Historia de territorio:** foto de comunidad (80%); degradado oscuro de abajo arriba; ≤2 líneas de texto blanco; logo blanco arriba a la izquierda.
- **C — Mensaje institucional:** fondo naranja (o verde para territorio); logo blanco centrado; ≤3 líneas Space Grotesk; slogan en cursiva blanca.

## Carrusel narrativo (formato principal de redes — reglas 2026-07)
5–9 láminas en `social.formato.vertical` (4:5) con arco **gancho → desarrollo → dato héroe → cierre CTA** (VJACel). Reglas duras:
- La proporción 60-25-10-5 se mide **sobre el carrusel completo**: máximo **2 láminas** con fondo a sangre naranja/verde (gancho y cierre); el resto respira en blanco, arena o foto real.
- Una idea por lámina, ≤40 palabras; **un foco por lámina**; máximo 2 recursos de énfasis (subrayado solo enlaces).
- Títulos **Space Grotesk Bold**; cuerpo **Carlito**; máximo dos fuentes.
- Foto con color auténtico (overlay máx. ~30% solo en gancho/cierre); texto sobre foto con degradado oscuro hasta ≥4.5:1; solo banco autorizado con consentimiento.
- **PROHIBIDO: imágenes generadas por IA para representar personas o comunidades** (solo conceptos abstractos u objetos).
- Logo solo como logo (nunca trazo decorativo ampliado ni textura); paleta estricta (sin amarillos/azules/grises azulados); verde solo territorio.
- Texturas culturales (p. ej. kanaas Wayuu): un patrón por pieza, en tinte de la paleta, solo si la pieza habla de ese territorio/pueblo.
- Cierre: fondo naranja (o verde si territorio), logo blanco, slogan en cursiva, llamado directo + URL.
- Señal de avance (flecha) consistente, mismo lugar en cada lámina.
Lista de chequeo completa: `04_componentes/social/carrusel.md` del sistema de diseño.

## Tamaños

**No los copies de aquí: mandan los tokens.** Los lienzos viven en
`social.formato.*` y se narran en `04_componentes/social/formatos.md`, que guarda
de dónde salió cada medida y cuándo se comprobó. Esta referencia traía nueve
tamaños sin una sola fuente, y al verificarlos el 2026-12-03 contra la
documentación de Meta el principal estaba desactualizado.

| Lienzo | Para qué | Estado |
|--------|----------|--------|
| `social.formato.vertical` (4:5) | **Default**: carrusel, post, relato, dato héroe | Verificado |
| `social.formato.cuadrado` (1:1) | Excepción: cuadrícula de perfil | `[POR CONFIRMAR]` |
| `social.formato.completo` (9:16) | Historias, reels, video corto, estado de WhatsApp | `[POR CONFIRMAR]` |
| `social.formato.enlace` (1,91:1) | Imagen al compartir un enlace (`og:image`) | Verificado |

Mínimos de marca en pantalla pequeña (logo, texto, margen) y sus equivalencias en
píxeles por lienzo: `04_componentes/social/formatos.md`.

## Qué plantilla corresponde a cada pieza

Las seis plantillas de FUCAI se definen **por función**, no por red, y su
especificación completa está en `04_componentes/social/plantillas.md`: dato héroe,
voz de la comunidad, relato de territorio, pilar de marca, convocatoria y Tienda
FUCAI. Las estructuras A/B/C de arriba son la forma corta de las cuatro primeras.
