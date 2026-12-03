# Catálogo de componentes — FUCAI

> Inventario de los componentes del sistema. Para FUCAI un "componente" es, sobre
> todo, una **pieza de documento** (no un botón web). Cada ficha vive en su
> subcarpeta. Los valores son autoridad de `03_tokens/tokens.json`; los
> generadores que producen las piezas viven en `scripts/`.

## Estados de madurez

- **Estable** — probado y producido por un generador en `scripts/`. Úsese.
  «Probado» significa que pasa `scripts/check_fucai.py`, que desde 2026-09 cubre
  `.docx`, `.pptx` y `.xlsx`. Los borradores que dicen «sin builder propio» no pueden
  ser estables todavía: les falta el generador, no la documentación.
- **Borrador** — definido, pero sin generador propio (se arma con primitivas o a
  mano). Úsese con cuidado.
- **Deprecado** — no usar; se conserva por historia.

## Inventario

| Componente | Carpeta | Estado | Generador / origen |
|------------|---------|--------|--------------------|
| Portada de documento | `documento/portada.md` | Estable | `fucai_docx.js → buildCover` |
| Banda arena (portada) | `documento/banda-arena.md` | Estable | `fucai_docx.js → coverFooterBand` |
| Pie naranja (contraportada) | `documento/pie-naranja.md` | Estable | `fucai_docx.js → backFooterBar` |
| Encabezado de acta | `documento/encabezado-acta.md` | Estable | `fucai_docx.js → textHeader` + bloque de título · QA `check_fucai.py` |
| Tabla de firmas | `documento/tabla-firmas.md` | Borrador | primitivas de tabla (sin builder propio) |
| Divisor de capítulo | `documento/divisor-capitulo.md` | Borrador | tabla de ancho completo en el cuerpo |
| One-pager de impacto | `documento/one-pager-impacto.md` | Borrador | `textHeader()` + `heroNumber()` + `dataTable()` (sin builder propio) |
| Libro y cartilla | `documento/libro-y-cartilla.md` | Borrador | aparato editorial, retícula y marcadores de diagramación |
| Markdown → PDF con marca | `documento/markdown-pdf/` | Estable | `fucai-markdown-pdf.css` + extensión `yzane.markdown-pdf` en VS Code |
| Portada de presentación | `presentacion/portada-titulo.md` | Estable | `fucai_pptx.js → titleSlide / sectionSlide` |
| Slide de contenido | `presentacion/slide-contenido.md` | Estable | `fucai_pptx.js → contentSlide` |
| Patrones de vista AppSheet | `appsheet/patrones.md` | Borrador | tokens `appsheet.*` (sin builder) |
| Notificaciones por correo (AppSheet) | `appsheet/notificaciones-correo.md` | Borrador | directrices de construcción (sin builder) |
| Formatos de redes e imprenta | `social/formatos.md` | Borrador | tokens `social.*` y `print.*`; verificado por `[B12]` |
| Plantillas de redes por función | `social/plantillas.md` | Borrador | Canva (brand kit); seis plantillas |
| Post de redes | `social/post.md` | Borrador | Canva (brand kit) |
| Story de redes | `social/story.md` | Borrador | Canva (brand kit) |
| Carrusel de redes | `social/carrusel.md` | Borrador | Canva (brand kit) |
| Guías por canal social | `social/canales/` | Borrador | estrategia por red (LinkedIn, Instagram, Facebook, X, TikTok) |
| Canal WhatsApp (grupos, estado, datos) | `social/canales/whatsapp.md` | Borrador | convención de nombres e imagen de grupo |
| Community management y gobernanza | `social/canales/community-management.md` | Borrador | marco de interacción, escalamiento y crisis |
| Inventario de canales y métricas | `social/canales/inventario.md` | Plantilla | a llenar por comunicaciones |
| Sistema de correo (capítulo del medio) | `email/sistema-de-correo.md` | Borrador | paleta, tipografía y anatomía común |
| Plantilla de email | `email/plantilla.md` | Borrador | HTML email / herramienta de envío |
| Boletín | `email/boletin.md` | Borrador | sobre `email/plantilla.md` |
| Campaña de mailing | `email/campana-mailing.md` | Borrador | guía de campaña (estrategia) |
| Firma de correo del personal | `email/sistema-de-correo.md` §10 | Borrador | HTML para Gmail; tokens `email.signature.*` |
| Botón web | `web/boton.md` | Borrador | HTML/React (tokens) |
| Card web | `web/card.md` | Borrador | HTML/React (tokens) |
| Cartografía (mapas) | `cartografia/README.md` | Borrador | reglas de marca; implementación en repo `fucai-geo` |
| Historia de impacto (formato editorial VJACel) | `../05_contenido-lenguaje/historia-de-impacto.md` | Borrador | formato transversal (carrusel, boletín, informes, web) |
| Specimen visual del sistema | — | Estable | `scripts/generators/fucai_specimen.js → dist/specimen.html` |

## Cómo leer una ficha

Cada ficha de `documento/` incluye: **anatomía · variantes · estados · reglas
técnicas críticas · cuándo usar / cuándo no · token + script** que la produce.
