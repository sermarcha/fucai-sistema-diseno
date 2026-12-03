# Componente — Story de redes

> Pieza vertical a pantalla completa (Canva). Estado: **borrador**.

## Anatomía

Formato vertical; un mensaje por story. Reusa las estructuras A/B/C de `post.md`
adaptadas a vertical: dato grande, historia de territorio con foto a sangre + degradado,
o mensaje institucional sobre fondo de color.

## Variantes / tamaños

Lienzo `social.formato.completo` (9:16), definido en `formatos.md` con su fuente
y su fecha. Sirve igual para historias, reels, video corto y estado de WhatsApp.

**Zonas seguras.** La interfaz de la aplicación tapa una franja arriba (nombre de
cuenta y controles) y otra abajo (campo de respuesta y botón de compartir). Ahí
no va texto, ni logo, ni el rostro de nadie. Las fracciones exactas están en
`social.formato.completo.zonaSegura.arriba` y `.abajo`, y hoy son `[POR CONFIRMAR]`.

## Reglas críticas

- Un elemento focal; texto breve y legible a tamaño móvil.
- `02_identidad-visual/logo/logo_blanco.png` sobre fondos oscuros/color; contraste ≥ 4.5:1 sobre foto.
- Verde solo territorio; consentimiento de imagen obligatorio.

## Cuándo usar / cuándo no

- **Usar:** contenido efímero/vertical.
- **No usar:** no llenar de texto los bordes; no foto sin consentimiento.

## Tokens

`brand.primary`, `brand.territory`, `text.onColor`, `font.family.heading`.
