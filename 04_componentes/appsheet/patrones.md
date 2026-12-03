# Componente — Patrones de vista AppSheet

> Identidad visual de las apps AppSheet de FUCAI. Para fórmulas/expresiones, usa el
> skill `appsheet-fundacion-caminos-de-identidad`. Estado: **borrador** (tokens sin builder).

## Tokens

- **Primario:** `appsheet.primary` → `brand.primary`: barra superior,
  acciones primarias, encabezados, acentos.
- **Acento:** `accent.appsheet` → `color.durazno`: realces suaves.
- **Superficies:** blanco y arena/arena claro; fondo general claro, **nunca naranja**.
- **Verde** (`brand.territory`): solo en módulos de territorio/naturaleza/ambiente.

## Anatomía / patrones de vista

- **Barra superior** naranja con `02_identidad-visual/logo/logo_blanco.png`; sobre fondo claro, `02_identidad-visual/logo/logo_naranja.png`.
- **Tarjetas/tablas:** encabezado naranja con texto blanco; filas/tarjetas alternas
  en arena claro.
- **Acciones:** primaria naranja; secundaria con contorno naranja sobre fondo claro.
- **Datos:** una serie → naranja; serie territorial → verde; ejes/etiquetas en grises.
- **Tipografía:** AppSheet no tiene Space Grotesk → **Roboto** para títulos; cuerpo
  en la fuente del sistema.

## Estados de registro

Es el patrón más usado de las apps de FUCAI (aprobaciones, envíos, seguimiento) y
el que más fácil se hace mal. Tres reglas, en orden:

1. **Forma + palabra siempre.** El color es refuerzo, nunca el mensaje.
2. **El color va en el ícono**, no en la etiqueta: la etiqueta va en negro, porque
   el naranja sobre blanco (3.9:1) no alcanza el 4.5:1 del texto de cuerpo.
3. **Ningún estado es verde.** El verde está reservado a territorio y en estas
   apps las dos cosas conviven: un módulo de chagras tiene registros
   territoriales *y* registros aprobados.

<!-- [GEN] derivado de tokens.json (state.*) -->

| Estado | Token | Ícono | Etiqueta | Color |
|--------|-------|-------|----------|-------|
| Aprobado / Completo / Enviado | `state.success` | check | «Aprobado» | #000000 |
| Pendiente / En preparación | `state.pending` | reloj | «Pendiente» | #666666 |
| Requiere atención / Vence pronto | `state.attention` | triángulo | «Revisar» | #E94513 |
| Rechazado / Vencido | `state.critical` | círculo con aspa | «Rechazado» | #C13A10 |

Detalle y razones en `02_identidad-visual/color.md`. En AppSheet esto se arma con
**format rules** por valor de columna (ícono + color de texto), no con fondos de
fila de color: el fondo de fila en color rompe la proporción 60-25-10-5.

## Reglas críticas

- Un foco por vista; íconos outline naranja/negro (verde solo ambiental).
- Proporción 60-25-10-5; superficies claras dominan.
- Contraste ≥ 4.5:1 en cuerpo; naranja↔blanco solo en títulos grandes.
- Nunca estado/categoría solo por color: acompañar con etiqueta o ícono.
- **El éxito no es verde** (ver arriba). Lo verifica `[B11]` en el build.
- Slogan en la pantalla "Acerca de"/pie de la app.

## Cuándo usar / cuándo no

- **Usar:** cualquier app AppSheet de FUCAI.
- **No usar:** no fondo naranja general; no verde fuera de lo territorial.

> [Pendiente: catálogo de vistas concretas (deck, tabla, detalle, dashboard) con
> sus formatos y tokens, y el set de íconos. El skill fija color/tipografía, no un
> catálogo de vistas.]
