# Componente — Card (web/HTML/React)

> Tarjeta de contenido web. Estado: **borrador**. Mantener ligero.

## Anatomía

Contenedor sobre fondo blanco: imagen o ícono opcional, título Space Grotesk,
cuerpo en la familia de cuerpo, y un enlace/acción. Redondeo `radius.container`
(4 px, el mismo radio de marca que el botón). Agrupación por espacio en blanco,
no por bordes pesados.

## Variantes

- Card de historia (con foto de comunidad) · card de dato · card de enlace.

## Estados

- Normal · hover (elevación mínima o cambio sutil de fondo `accent.soft`) · foco visible.

## Reglas críticas

- **Un foco por card**; mucho aire; proporción 60-25-10-5.
- Verde solo en cards de territorio/ambiente.
- Foto con consentimiento y texto con contraste ≥ 4.5:1 (ver `06_accesibilidad/`).
- Profundidad mínima (FUCAI es plana y sofisticada; ver `forma-y-profundidad.md`).

## Cuándo usar / cuándo no

- **Usar:** listados de historias, datos o enlaces en web.
- **No usar:** no sombras de color; no bordes pesados como recurso principal.

## Tokens

`surface.page.web`, `brand.primary`, `text.body`, `text.heading`, `accent.soft`,
`radius.container` (4 px — antes esta ficha ofrecía 4 u 8 px sin criterio; el
alias zanja la ambigüedad con el valor del Manual v1.1 §6.4),
`font.size.web.h3` para el título y `font.size.web.body` para el cuerpo,
`space.web.lg` entre elementos y `space.web.xl` entre tarjetas, y `elevation.sm`
solo si una elevación es imprescindible (default sin sombra). Ver
`02_identidad-visual/forma-y-profundidad.md`, `tipografia.md` y
`espaciado-y-layout.md`.
