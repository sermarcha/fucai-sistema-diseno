# Análisis detallado de vacíos — Sistema de Diseño FUCAI

**Fecha:** 2026-06-25 · **Estado del repo:** `v1.7.0` + commit `672e9a3` (migración a Git LFS).
Búsqueda exhaustiva de huecos: no solo los marcadores `[Pendiente]`/`[POR CONFIRMAR]`
(38 en 24 archivos), sino inconsistencias, dependencias ausentes, deuda técnica y de
proceso. Severidad: **A** alto · **M** medio · **B** bajo. Tipo: **decisión** (humana
de FUCAI) · **deuda** (técnica, implementable).

> **Actualización 2026-06-25 (pendiente de commit).** Resueltos con información oficial
> de FUCAI y trabajo técnico: ✅ posicionamiento, arquetipo y personalidad de marca
> (`plataforma-de-marca.md`) · ✅ audiencias — 3 grupos oficiales (`audiencias.md`) ·
> ✅ narrativa, diferenciadores, lucha y pitch · ✅ dependencia `naane-branding`
> (copiada a `skill/naane-branding/`) · ✅ CI (`.github/workflows/ci.yml`) · ✅ tokens
> reservados documentados. **Siguen abiertos:** builders docx, QA pptx/xlsx, logo
> mono/SVG/tamaño mín., iconos, colores de estado, H4–H6/rem, grilla/breakpoints,
> alineación de léxico de textos oficiales, política de localización, LICENSE, URL del repo.

## 0. Git / LFS / versión (proceso)

- ✅ **Git LFS quedó activo:** los 16 binarios (logos, fuentes, plantillas) están como
  punteros LFS y todos los cubre `.gitattributes`. Cierra una deuda previa.
- **(B · deuda)** El commit `672e9a3` ("descripción del cambio") **no sigue** la
  convención de commits de `CONTRIBUTING.md`, **no subió versión** (sigue 1.7.0), **no
  tiene tag** ni entrada en `CHANGELOG.md`. → versionar/etiquetar y registrar el cambio.
- **(B · deuda)** Verificar que el **remoto/host soporte LFS** al hacer `push` (GitHub
  lo soporta; otros host pueden requerir configuración/cuota).

## 1. Capa estratégica (01_fundamentos)

- **(A · decisión)** **Posicionamiento formal** (declaración "Para X, FUCAI es Y que
  Z"), **arquetipo de marca** y **enunciado de personalidad** de una frase: siguen como
  `[Pendiente]` en `plataforma-de-marca.md`. Misión/Visión/Valores ya están.
- **(M · decisión)** **Perfiles de audiencia detallados** (necesidades, canales,
  objeciones) en `audiencias.md`: hoy es síntesis, no investigación de públicos.

## 2. Lenguaje y voz (05_contenido-lenguaje)

- **(M · decisión)** **"familias acompañadas"**: término solicitado pero **no aparece
  verbatim** en el skill ni en el repo; confirmar si reemplaza o convive con
  "comunidades participantes/protagonistas". (En `DESIGN.md` y léxico.)
- **(M · decisión)** **Política de localización**: qué piezas se traducen y a qué
  lenguas (Wayuunaiki u otras), flujo y responsables (`localizacion.md`).
- **(B · decisión)** Convenciones de **puntuación** (comillas «» vs " ") en `guia-editorial.md`.
- **(B · decisión)** **Catálogos de microcopy** validados (formularios reales,
  mensajes de error definitivos) en `microcopy.md`.
- **(B · decisión)** Ampliación del **glosario** por términos de proyecto (`lexico-institucional.md`).

## 3. Identidad visual (02_identidad-visual)

- **(M · deuda)** **Logo:** falta la **versión monocromática (negra)**, el **tamaño
  mínimo** (mm/px) y el **formato vectorial (SVG)** — hoy solo hay PNG.
- **(M · deuda)** **Iconografía de interfaz:** la carpeta `iconos/` está **vacía**
  (solo `.gitkeep`); faltan la **grilla de construcción**, los tamaños estándar y la
  **librería de `.svg`** outline. *(2026-09: el **ícono de aplicación** sí quedó
  resuelto — estilo Cristal FUCAI en `prompts-cristal.md`. El vacío que queda es el
  set plano de interfaz.)*
- **~~Colores de estado~~ — RESUELTO (2026-09).** El sistema define la capa funcional
  `state.*` (`success` `#0F7B4F`, `danger` `#9B2226`, `info` `#2A6F97`, más `warning` y
  `neutral` que reusan naranja y gris). Vive **fuera de `color.*`**: la paleta de marca
  sigue cerrada y estos colores solo existen dentro de interfaces, nunca en piezas
  públicas ni documentos, y nunca solo color. El verde de «cerrado» es funcional y
  **no** es `brand.territory`, que sigue siendo solo narrativo. Los tres valores nuevos
  pasan AA sobre blanco y sobre arena claro.
- **(M · deuda)** **Tipografía web:** faltan **H4–H6** y la conversión de la escala (pt)
  a **rem/px** para web.
- **(M · deuda)** **Grilla de columnas y breakpoints** responsive (web/AppSheet): no tokenizados.
- **(B · decisión)** **Ilustración:** sin set ilustrativo propio definido
  (`ilustracion.md`). *(2026-09: el estilo **generativo** sí está fijado —
  Cristal FUCAI, con ADN, plantilla de prompt y bloques por formato.)*
- **(B · decisión)** **Fotografía:** falta el **enlace al banco autorizado en Drive** y
  el formato de registro de consentimiento (`fotografia.md`).
- **(B · deuda)** **Modo oscuro:** las rampas de **visualización de datos** no se
  re-especifican para fondo negro (contraste/serie en oscuro).

## 4. Tokens (03_tokens)

- **(B · deuda)** **Tokens sin consumidor**: `accent.territorySoft`, `text.footer`,
  `docx.tableHeader.text`, `pptx.titleSlide.text`, `appsheet.accent` están definidos
  pero ningún generador ni documento los referencia. → conectarlos al motor o
  documentarlos como "reservados". *(2026-09: el capítulo de correo ya consume el
  grupo `email.*` ampliado, y su tabla de paleta está bajo verificación `[GEN]`.)*
- **Aclaración (no es vacío):** las 21 entradas `dataviz.ramp.*` y los primitivos de
  paso de rampa (`naranja-medio`, `verde-oscuro`, etc.) **sí se consumen**
  programáticamente (vía `lib/tokens` → `RAMP_*` y `tokens.css`); no son huérfanos.

## 5. Motor y scripts (deuda técnica)

- **(M · deuda)** **Builders documentados pero no implementados** en `fucai_docx.js`:
  `actaHeader()`, `signatureTable()`, `chapterDivider()` (hoy se arman a mano).
- **~~QA parcial~~ — RESUELTO (2026-09).** `check_fucai.py` cubre ya los tres formatos
  OOXML, sin dependencias externas: comprueba que **todo color explícito del artefacto
  sea un token**. En `.xlsx` solo se revisan `<fonts>`, `<fills>` y `<borders>` —el
  bloque `<indexedColors>` es la tabla heredada que Excel escribe en todo archivo y
  daba 40 falsos positivos—. Probado contra las tres plantillas de `assets/templates/`
  y verificado inyectando deriva a propósito.
- **(B · deuda)** **Publicación del `.skill`** por Releases/CI desde `dist/skill/`:
  el empaquetado existe (`build-skill --package`), falta el disparador automático.

## 6. Co-branding (dependencia ausente)

- **(M · decisión/deuda)** El skill **`naane-branding`** se referencia en **8 archivos**
  (incl. `cobranding-naane.json`, `manual-de-logo.md`, `DESIGN.md`) pero **no está en el
  repo**. Quien use solo este repositorio no tiene las reglas de *lockup* AICS+NAANE ni
  los logos del consorcio. → **decidir:** copiar `naane-branding` al repo (como se hizo
  con `fucai-branding`) o declarar explícitamente la dependencia externa y dónde vive.

## 7. Infraestructura del repositorio (deuda)

- ✅ **~~Sin CI~~ — CORREGIDO (2026-12-03): la entrada llevaba meses en rojo sin
  serlo.** `.github/workflows/ci.yml` existe desde junio de 2026 y corre en cada
  push y cada PR: validez de `tokens.json`, las verificaciones de `build-skill.js`
  y el empaquetado del skill.
- **(M · deuda)** **Sin pruebas automatizadas** de los generadores (docx/pptx/xlsx) ni
  de la integridad de tokens/temas (hoy se valida a mano).
- **(B)** Falta un `LICENSE` explícito a nivel de repo (package.json dice `UNLICENSED`;
  las fuentes Space Grotesk son OFL, documentado en `FUENTES.md`).

## 8. Submarca Tienda (no es vacío)

`tienda-fucai.json` usa la paleta FUCAI por decisión del dueño de marca; la ausencia de
subpaleta propia es una **decisión registrada**, no un hueco.

---

## 11. Redes, imprenta e imagen ética (Entrega C, 2026-12-03)

### Cerrados

- ✅ **Medidas de redes sin fuente — RESUELTO.** Eran nueve tamaños en prosa
  repartidos por siete archivos, ninguno con fuente, y al comprobarlos el
  2026-12-03 contra la documentación de Meta el principal llevaba meses
  desactualizado (Meta recomienda 1440 × 1800, no 1080 × 1350). Ahora son cuatro
  lienzos en `social.formato.*`, nombrados por geometría y no por red, cada uno
  con `fuente`, `verificado` y `estado` en `$extensions.fucai`. `[B12]` falla si
  falta el dato y avisa a los doce meses; `[B13]` impide volver a escribir una
  medida a mano en la prosa.
- ✅ **Producción de imprenta sin tokenizar — RESUELTO.** Sangrado, resolución,
  perfil y formato de entrega vivían en **una sola frase** de `color-system.md`.
  Son `print.*`, sin cambiar ningún valor, y la prosa es ahora tabla `[GEN]`.
- ✅ **Chequeo ético de selección de imagen — RESUELTO.** Seis preguntas antes de
  publicar, estructura de consentimiento (qué se pide, a quién, cómo se guarda),
  edición permitida y prohibida, y formato de crédito. Ver `fotografia.md`.
- ✅ **WhatsApp fuera del sistema — RESUELTO.** Tiene ficha de canal propia, con
  la convención de nombres de grupo y las reglas de protección de datos.
- ✅ **El espejo del skill podía contradecir a su fuente sin que nadie lo viera —
  RESUELTO en parte.** `[B14]` verifica reglas invariantes entre documento fuente
  y espejo. Hoy cubre tres pares; ver abajo el que falta.

### Abiertos (nuevos)

| # | Tipo | Qué falta | Recomendación |
|---|------|-----------|---------------|
| 1 | decisión | **Mínimos de marca en pantalla pequeña**: `social.marca.logoMinAncho` (10 %), `textoMin` (3 %) y `margen` (5 %) son recomendaciones, no decisión tomada | Ratificar. El 10 % no es gusto: es el único valor que cumple el piso de ~96 px del manual de logo en los cuatro lienzos |
| 2 | deuda | **Dos lienzos sin verificar**: Meta no publica resolución para 1:1, y su ficha de historias no se lee sin sesión iniciada | Abrir la guía de anuncios de Meta con sesión iniciada y actualizar `verificado` y `estado` |
| 3 | deuda | **LinkedIn y X sin lienzo**: `canales/inventario.md` sigue sin decir si esas cuentas están activas | Diligenciar el inventario. Ningún token sin consumidor: si la red no se usa, su lienzo no entra |
| 4 | decisión | **Margen de seguridad de imprenta** (`print.margenSeguridad`, 5 mm): no venía en el Manual | Confirmar con la imprenta antes del primer tiraje |
| 5 | **decisión ética** | **Protección de identidad de niñez**: no hay regla escrita | Adoptar la recomendación más protectora ya redactada en `fotografia.md`, y alinearla con la política de salvaguarda si existe |
| 6 | decisión | **Flujo de aprobación de piezas**: quién revisa qué | Ratificar la propuesta de `plantillas.md`. La fila que importa: toda pieza pedida por un tercero pasa por comunicaciones |
| 7 | deuda | **Formato de autorización y banco de imágenes**: sigue sin enlazarse la carpeta de Drive | Enlazar, **no redactar uno nuevo**: dos formatos circulando es peor que ninguno |
| 8 | **contradicción** | **`subbrands.md` contradice a la taxonomía**: dice que Tienda FUCAI usa «subpaleta extendida (terracota, ocre…)» cuando `taxonomia.md` y `DESIGN.md` registran que esa subpaleta **se descartó** (dueño de marca, 2026-06) | Corregir el skill y **añadir el par a `[B14]`**. No se hizo aquí porque tocar una regla de submarca es del Guardián de marca, y porque añadir hoy ese par pondría el CI en rojo |
| 9 | deuda | **Plantillas de Canva por crear**: el repositorio guarda la especificación de las seis plantillas; los archivos editables no existen todavía | Crearlas en Canva y llenar la columna de enlace en `plantillas.md` |

## 13. La plantilla .docx guardada no es la que produce el generador (2026-12-03)

Hallazgo de la regeneración de cierre de la Entrega C, y es anterior a ella:
está igual en `origin/main`.

- **(M · deuda)** `FUCAI_Informe_Base.docx` lleva el **slogan del pie en naranja**
  (`color.naranja`), mientras que `fucai_docx.js` lo genera hoy en
  `color.gris-texto`. **El generador tiene razón**: naranja sobre arena da 3.2:1,
  válido solo para títulos grandes en negrita, y el slogan del pie es texto de
  cuerpo; gris texto sobre arena da 10.3:1. La plantilla guardada quedó de una
  versión anterior a esa corrección.
  → Regenerar la plantilla y volver a commitearla. No se hizo en esta entrega
  porque la regla dura del plan es que **los documentos de oficina no cambian**.
- **(B · deuda)** Los `.pptx` generados **embeben la ruta absoluta** del logo en
  el atributo `descr` de cada diapositiva (hoy, la ruta de la máquina que generó
  el archivo; en el commitado, `/home/claude/...`). No afecta a lo que se ve, pero
  hace que dos máquinas nunca produzcan el mismo archivo e impide comparar por
  bytes. → Escribir un `descr` fijo y descriptivo.

Nada de esto lo introdujo la Entrega C: se comprobó regenerando las tres
plantillas desde un árbol limpio de `origin/main` y comparando parte por parte.
Las tres salen **idénticas** a las de esta rama.

## 12. El CSS del sitio en vivo no es el del repositorio (2026-12-03)

Se descargó el CSS que de verdad sirve `www.fucaicolombia.org`
(`static1.squarespace.com/.../custom.css`, 484 KB) y se comparó con
`04_componentes/web/squarespace/fucai-custom.css`. **No tienen nada que ver.**

- El archivo del repositorio **nunca se publicó**: conserva sin sustituir los
  marcadores `HERO_ID` y `ALIADOS_ID` que su propia cabecera manda reemplazar
  antes de publicar, y ninguno de sus `!important` aparece en producción.
- El sitio corre un sistema propio de **57 variables `--fucai-*`** con otros
  nombres, bastante disciplinado: solo **8 hex** fuera de los tokens en 484 KB.
- **(A · deuda)** `[B4]` verifica, entonces, **un archivo que nadie usa**: da
  verde sobre un borrador y no mira la producción. Es un verde falso.

### Lo que el sitio hace y el sistema prohíbe

<!-- paleta-libre: son los hex DEL SITIO EN VIVO, citados como deriva; no son paleta FUCAI -->

| En vivo | Regla del sistema |
|---|---|
| `border-radius: 999px` (18 veces) | «FUCAI evita la pastilla completa» (`radius`) |
| `box-shadow` con naranja a 35 % (2 veces) | «Nunca sombras de color» (`elevation`) |
| `#161513` para las bandas oscuras | Existe `color.negro-calido` (`#161310`) creado justo para eso: el sitio derivó 3 unidades |
| `#B5340D`, `#111111`, `#A39E8C`, `#D9D9D9`, `#D9D2B8` | Fuera de la paleta |
| `#25D366` / `#1FA855` (botón de WhatsApp) | Color de marca de un tercero; caso análogo a `carto.*` |

### Dos huecos del sistema que el sitio dejó a la vista

<!-- paleta-libre: #B5340D es el naranja que el sitio se fabricó; se cita como contraejemplo -->

Son los más interesantes, porque el sitio no inventó por capricho: **resolvió
necesidades que el sistema no cubre**.

1. **(M · decisión) Falta un naranja de texto.** `color.naranja` da 3.9:1 sobre
   blanco y no alcanza el 4.5:1 del cuerpo, así que el sitio se fabricó
   `#B5340D`. O se tokeniza un naranja de texto, o se escribe la regla de que no
   existe y los enlaces van en negro.
2. **(B · decisión) Falta un octavo paso de espaciado.** El sitio usa `96px`
   para el aire entre secciones; la escala llega a 48.

**No se tocó el sitio ni el CSS**: está fuera del alcance de esta entrega y la
regla de independencia de plataforma manda, con la migración a Shopify en curso.
Queda levantada el acta.

---

## 9. Campañas y ecosistema digital (aprendizajes 2026-09)

Abiertos por el proyecto *Ecosistema 35 Voces*; el detalle y la propuesta de cada
uno están en `aprendizajes-ecosistema-35-voces-2026-09.md`.

- **~~Oscuro `#161310` del sitio sin token~~ — RESUELTO (2026-09).** Es ya
  `color.negro-calido`, y el tema oscuro lo adopta como superficie en vez de `#000000`.
- **~~Colores de cartografía sin definir~~ — RESUELTO (2026-09).** Son el grupo
  `carto.*`, extensión válida **solo dentro de un mapa**.
- **(M · deuda)** **Enlaces fuera de `.sqs-block-content`:** el CSS de Squarespace
  solo pinta de naranja los enlaces de párrafo y lista. Cualquier `<a>` fuera de
  esos selectores sale azul de navegador y rompe la paleta cerrada. Falta un
  fallback; no se añadió aquí porque un `a { }` general puede pisar la navegación
  del sitio en vivo y merece probarse.
- **(M · deuda)** **Componentes web de campaña sin ficha:** tarjeta de relato,
  filtro por tag/territorio con estado en texto y filete (no solo color), contador
  de serie como variante de dato héroe, hero de «objeto ancla», bloque de sección
  de campaña en home y plantilla de artículo testimonial. Nacieron en el proyecto y
  funcionan; falta ficharlos.
- **(M · deuda)** **Estado «en preparación»:** patrón para contenido que aún no
  llega —tarjeta en arena claro y etiqueta de **texto**, no solo color—. Con una
  regla dura asociada: **prohibido el *lorem ipsum*** en piezas que se muestran a
  comunidades o aliados.
- **(M · decisión)** **Ficha de relato como esquema de contenido:** `slug`, fecha,
  voz, pueblo/territorio, tags, ilustración, título SEO y llamado. Definida una vez
  y consumida por blog, landing, carrusel, home y boletín. Falta publicarla como
  componente reutilizable por cualquier campaña narrativa.
- **(M · deuda)** **Plantilla HTML de envío del boletín de serie:** la maqueta está
  definida (§8.1 del capítulo de correo); falta el HTML real con tablas y estilos
  en línea, probado en Gmail y Outlook.
- **(B · decisión)** **Modelo «campaña = datos + plantillas por canal»:** una sola
  fuente de datos y cinco salidas. Funcionó; falta documentarlo como método.
- **(B · decisión)** **Set de íconos:** sigue `[POR CONFIRMAR]` (Lucide recoloreado
  o set propio). Es el mismo vacío del apartado 3, visto desde el lado digital.

## 10. Apps AppSheet (aprendizajes 2026-09)

Abiertos por la revisión de FucaiCampo; el detalle está en
`04_componentes/appsheet/estandar-de-app.md`.

- **(M · deuda)** **Orden de los estados:** AppSheet agrupa alfabéticamente, no por
  flujo. La solución estándar es una columna virtual de orden (1 = Borrador …
  9 = Legalizado); falta aplicarla y fijarla como convención.
- **(M · deuda)** **Paleta de estados dispersa** entre avances, pasajes y hallazgos:
  tres conjuntos de Format Rules que deberían ser uno. **Ya no está bloqueada:** con
  `state.*` resuelto, es trabajo de aplicar los cinco tokens en las apps.
- **(M · deuda)** **Vistas con nombre técnico visible** (`coord_proyectos_Detail`,
  `rf_*_Detail`): todo lo que ve la persona necesita Display Name en español.
- **(M · deuda)** **Set de íconos de estado:** hoy Font Awesome vía Format Rules, sin
  catálogo fijado. Es el mismo vacío de iconografía del apartado 3, visto desde la app.
- **(A · decisión)** **Llevar el estándar a las demás apps** del ecosistema (Caminos
  Artesanos, Activos FUCAI, CRM B2B, Bancabundancia, Catálogo Maderables). Es lo que
  convierte cinco apps sueltas en una familia.

---

## Resumen por prioridad

| Prioridad | Vacíos |
|-----------|--------|
| **Alta (decisión humana)** | Posicionamiento formal · arquetipo · personalidad. |
| **Media (decisión)** | "familias acompañadas" · política de localización · colores de estado · audiencias detalladas. |
| **Media (deuda técnica)** | Logo (mono/SVG/tamaño mín.) · librería de iconos · H4–H6 + escala web · grilla/breakpoints · builders docx · QA pptx/xlsx · dependencia `naane-branding` · CI · pruebas. |
| **Baja** | Tokens sin consumidor · convención de commit/tag del último cambio · puntuación · glosario · microcopy · ilustración · banco de fotos · data-viz en oscuro · LICENSE · LFS en remoto. |

**Nada de lo anterior es un error del sistema:** son extensiones previstas (decisiones
de marca de FUCAI) o deuda técnica acotada. La fuente de verdad (tokens), el motor y la
verificación `[GEN]` están sanos y en sincronía.
